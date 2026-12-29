import { NextResponse } from "next/server";
import { contactLimits, deliveryErrorMessage } from "@/lib/form-fields";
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

  const submittedAt = new Date().toISOString();
  const leadPayload = {
    name,
    email,
    companyOrProjectName: values.company || "Not provided",
    whatAreYouBuilding: values.projectType || "Not provided",
    whatDoYouNeedHelpWith: values.help || "Not provided",
    timeline: values.timeline || "Not provided",
    budgetRange: values.budget || "Not provided",
    message,
    source: contactSource,
    submittedAt,
  };

  // The webhook address stays on the server. Never report success unless n8n accepted the data.
  const failure = await deliverToWebhook(process.env.N8N_CONTACT_WEBHOOK_URL, leadPayload);

  if (failure) {
    console.error("[lead-not-delivered] Contact form", { reason: failure, email, submittedAt });
    return rejectRequest(deliveryErrorMessage, 502);
  }

  return NextResponse.json({ message: "Thanks! I got your request. I'll reply by email with the next steps." });
}
