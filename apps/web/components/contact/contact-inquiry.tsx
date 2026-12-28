"use client";

import { InquiryForm } from "./inquiry-form";
import { createHttpInquirySubmitter } from "./inquiry-adapter";
import type { InquirySubmitter } from "./inquiry";

let transport: InquirySubmitter | undefined;
const submitInquiry: InquirySubmitter = (values, signal) => {
  transport ??= createHttpInquirySubmitter(window.location.origin);
  return transport(values, signal);
};

export function ContactInquiry() {
  return <InquiryForm submitInquiry={process.env.NEXT_PUBLIC_INQUIRIES_ENABLED === "true" ? submitInquiry : undefined} />;
}
