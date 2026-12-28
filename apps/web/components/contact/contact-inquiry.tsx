"use client";

import { InquiryForm } from "./inquiry-form";
import type { InquirySubmitter } from "./inquiry";
import { SERVICES } from "@amplifyworld/shared";

const submitInquiry: InquirySubmitter = async (values, signal) => {
  const response = await fetch("https://formsubmit.co/ajax/amplifyworld.official@gmail.com", {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({
      name: values.name,
      email: values.email,
      phone: values.phone,
      company: values.company,
      service: SERVICES.find(service => service.id === values.service)?.title ?? values.service,
      message: values.message,
      _subject: "AmplifyWorld website inquiry",
      _template: "table",
      _honey: ""
    }),
    signal,
    credentials: "omit",
    cache: "no-store"
  });
  const data = await response.json();
  // The activation response is not a delivered inquiry.
  if (!response.ok || (data.success !== true && data.success !== "true") ||
      typeof data.message !== "string" || !/successfully submitted|thank you|submission received/i.test(data.message) ||
      /activat|confirm your email|not verified/i.test(data.message)) {
    throw new Error("Form submission not confirmed");
  }
  return { status: "accepted" };
};

export function ContactInquiry() {
  return <InquiryForm submitInquiry={submitInquiry} />;
}
