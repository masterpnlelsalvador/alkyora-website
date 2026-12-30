import { NextResponse } from "next/server";
import { contactLimits, contactMessageMinLength, deliveryErrorMessage } from "@/lib/form-fields";
import { deliverToWebhook, isValidEmail, readSubmission, rejectRequest } from "@/lib/form-server";

const contactSource = "Alkyora Contact Form";

export async function POST(request: Request) {
  const { values, rejection } = await readSubmission(request, "contact", contactLimits);

  if (rejection) {
    return rejection;
  }

  const { name, email, message } = values;

  if (!name || !email || !message) {
    return rejectRequest("Name, email, and message are required.");
  }

  if (!isValidEmail(email)) {
    return rejectRequest("Please enter a valid email address.");
  }

  if (message.length < contactMessageMinLength) {
    return rejectRequest(`Please tell me a bit more (at least ${contactMessageMinLength} characters).`);
  }

  const submittedAt = new Date().toISOString();
  // Field names match the n8n contact workflow. Empty fields stay empty so the
  // notification email skips them. locale "en" picks the English auto-reply.
  const leadPayload = {
    name,
    email,
    companyOrProjectName: values.company ?? "",
    whatAreYouBuilding: values.projectType ?? "",
    needHelpWith: values.help ?? "",
    timeline: values.timeline ?? "",
    budgetRange: values.budget ?? "",
    message,
    locale: "en",
    source: contactSource,
    submittedAt,
  };

  // The webhook address stays on the server. Never report success unless n8n accepted the data.
  const failure = await deliverToWebhook("CONTACT", leadPayload);

  if (failure) {
    console.error("[lead-not-delivered] Contact form", { reason: failure, email, submittedAt });
    return rejectRequest(deliveryErrorMessage, 502);
  }

  return NextResponse.json({ message: "Thanks! I got your request. I'll reply by email with the next steps." });
}
