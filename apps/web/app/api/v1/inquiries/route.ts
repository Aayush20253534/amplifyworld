import { createHash, createHmac } from "node:crypto";
import { Pool } from "pg";
import nodemailer from "nodemailer";
import { NextResponse } from "next/server";
import { INQUIRY_FIELDS, normalizeInquiry, validateInquiry, type InquiryValues } from "@/components/contact/inquiry";
import { SERVICES } from "@amplifyworld/shared";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 30;
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
const mailbox = "amplifyworld.official@gmail.com";
let pool: Pool | undefined;

function database() {
  if (!process.env.INQUIRY_DATABASE_URL) throw new Error("database_not_configured");
  const url = new URL(process.env.INQUIRY_DATABASE_URL);
  if (url.protocol !== "postgresql:" && url.protocol !== "postgres:") throw new Error("invalid_db_url");
  url.searchParams.delete("sslmode");
  url.searchParams.delete("channel_binding");
  return pool ??= new Pool({ connectionString: url.toString(), ssl: { rejectUnauthorized: true }, max: 2, connectionTimeoutMillis: 8000, idleTimeoutMillis: 10000, query_timeout: 12000 });
}

function response(status: number, data: object) {
  return NextResponse.json(data, { status, headers: { "Cache-Control": "no-store" } });
}

export async function POST(request: Request) {
  // The existing production secret was saved under the shorter key; accept it securely.
  const smtpPassword = process.env.INQUIRY_SMTP_PASSWORD ?? process.env.INQUIRY_SMTP_;
  if (process.env.INQUIRY_CONTACT_ENABLED !== "true" || !process.env.INQUIRY_DATABASE_URL || !smtpPassword || !process.env.INQUIRY_ABUSE_HASH_SECRET) {
    return response(503, { error: { code: "UNAVAILABLE" } });
  }
  const origin = request.headers.get("origin");
  if (origin !== new URL(request.url).origin && origin !== "https://www.amplifyworld.in" && origin !== "https://amplifyworld.in") {
    return response(403, { error: { code: "ORIGIN_NOT_ALLOWED" } });
  }
  const id = request.headers.get("idempotency-key");
  if (!id || !UUID.test(id)) return response(400, { error: { code: "INVALID_RECEIPT" } });
  if (!request.headers.get("content-type")?.startsWith("application/json")) return response(415, { error: { code: "INVALID_CONTENT_TYPE" } });
  let input: unknown;
  try {
    const raw = await request.text();
    if (Buffer.byteLength(raw, "utf8") > 24000) return response(413, { error: { code: "TOO_LARGE" } });
    input = JSON.parse(raw);
  } catch { return response(400, { error: { code: "INVALID_BODY" } }); }
  if (!input || typeof input !== "object" || Array.isArray(input) ||
      INQUIRY_FIELDS.some(field => typeof (input as Record<string, unknown>)[field] !== "string")) {
    return response(400, { error: { code: "INVALID_BODY" } });
  }
  const values: InquiryValues = normalizeInquiry(Object.fromEntries(INQUIRY_FIELDS.map(field => [field, (input as InquiryValues)[field]])) as InquiryValues);
  values.email = values.email.toLowerCase();
  const fields = validateInquiry(values);
  if (Object.keys(fields).length) return response(422, { error: { fields } });
  const requestHash = createHash("sha256").update(JSON.stringify(values)).digest("hex");
  const ip = request.headers.get("x-vercel-forwarded-for") ?? request.headers.get("x-forwarded-for") ?? "unknown";
  const bucket = createHmac("sha256", process.env.INQUIRY_ABUSE_HASH_SECRET)
    .update((ip.split(",")[0] ?? "unknown").trim() + "|" + Math.floor(Date.now() / 3600000)).digest("hex");
  try {
    const db = database();
    const existing = await db.query("SELECT request_hash, notification_status FROM contact_inquiries WHERE id = $1", [id]);
    if (existing.rowCount) {
      if (existing.rows[0].request_hash !== requestHash) return response(409, { error: { code: "IDEMPOTENCY_CONFLICT" } });
      if (existing.rows[0].notification_status === "sent") return response(200, { status: "accepted", receiptId: id });
    } else {
      const rate = await db.query(
        "INSERT INTO contact_rate_limits (bucket, hits, expires_at) VALUES ($1, 1, now() + interval '2 hours') ON CONFLICT (bucket) DO UPDATE SET hits = contact_rate_limits.hits + 1 WHERE contact_rate_limits.hits < 12 RETURNING hits", [bucket]);
      if (!rate.rowCount) return response(429, { error: { code: "RATE_LIMITED" } });
      await db.query("DELETE FROM contact_rate_limits WHERE expires_at < now()");
      await db.query(
        "INSERT INTO contact_inquiries (id, request_hash, name, email, phone, company, service, message) VALUES ($1,$2,$3,$4,$5,$6,$7,$8) ON CONFLICT (id) DO NOTHING",
        [id, requestHash, values.name, values.email, values.phone || null, values.company || null, values.service, values.message]);
    }
    const claim = await db.query(
      "UPDATE contact_inquiries SET notification_status = 'sending', attempts = attempts + 1, lease_until = now() + interval '2 minutes' WHERE id = $1 AND request_hash = $2 AND attempts < 5 AND (notification_status IN ('pending','failed') OR (notification_status = 'sending' AND lease_until < now())) RETURNING id",
      [id, requestHash]);
    if (!claim.rowCount) {
      const state = await db.query("SELECT request_hash, notification_status FROM contact_inquiries WHERE id = $1", [id]);
      if (state.rows[0]?.request_hash === requestHash && state.rows[0]?.notification_status === "sent") return response(200, { status: "accepted", receiptId: id });
      return response(409, { error: { code: "DELIVERY_PENDING" } });
    }
    try {
      const transport = nodemailer.createTransport({
        host: "smtp.gmail.com", port: 465, secure: true,
        auth: { user: mailbox, pass: smtpPassword.replace(/\s/g, "") },
        connectionTimeout: 7000, greetingTimeout: 7000, socketTimeout: 10000,
        tls: { minVersion: "TLSv1.2" },
      });
      const service = SERVICES.find(s => s.id === values.service)?.title ?? "Not sure yet";
      const mail = await transport.sendMail({
        from: { name: "AmplifyWorld Website", address: mailbox }, to: mailbox,
        replyTo: values.email, subject: "New AmplifyWorld website inquiry",
        messageId: "<" + id + "@amplifyworld.in>",
        text: ["New enquiry received via amplifyworld.in", "", "Receipt: " + id,
          "Name: " + values.name, "Email: " + values.email, "Phone: " + (values.phone || "-"),
          "Company: " + (values.company || "-"), "Service: " + service, "", values.message].join("\n"),
      });
      if (!mail.accepted?.length) throw new Error("email_not_accepted");
    } catch {
      await db.query("UPDATE contact_inquiries SET notification_status = 'failed', lease_until = NULL WHERE id = $1 AND notification_status = 'sending'", [id]);
      console.error("Inquiry email delivery failed; durable receipt stored");
      return response(503, { error: { code: "EMAIL_DELIVERY_PENDING" } });
    }
    await db.query("UPDATE contact_inquiries SET notification_status = 'sent', notified_at = now(), lease_until = NULL WHERE id = $1", [id]);
    return response(201, { status: "accepted", receiptId: id });
  } catch {
    console.error("Inquiry storage or delivery state update failed");
    return response(503, { error: { code: "UNAVAILABLE" } });
  }
}
