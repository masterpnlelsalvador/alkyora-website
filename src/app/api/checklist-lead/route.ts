import { after, NextResponse } from "next/server";
import { checklistLimits } from "@/lib/form-fields";
import { deliverToWebhook, isValidEmail, readSubmission, rejectRequest } from "@/lib/form-server";

const downloadUrl = "/downloads/ai-automation-security-checklist.pdf";
const checklistSource = "Alkyora Checklist";

// Room for both webhook attempts (10 seconds each) after the response is sent.
export const maxDuration = 30;

export async function POST(request: Request) {
  const { values, rejection } = await readSubmission(request, "checklist", checklistLimits);

  if (rejection) {
    return rejection;
  }

  const { name, email } = values;

  if (!name || !isValidEmail(email)) {
    return rejectRequest("Name and a valid email are required.");
  }

  const submittedAt = new Date().toISOString();
  const leadPayload = {
    name,
    email,
    whatAreYouBuilding: values.projectType || "Not provided",
    source: checklistSource,
    submittedAt,
  };

  // The visitor gets the PDF right away; n8n is notified after the response is sent.
  after(async () => {
    const failure = await deliverToWebhook(process.env.N8N_CHECKLIST_WEBHOOK_URL, leadPayload);

    if (!failure) {
      return;
    }

    console.error("[lead-not-delivered] Checklist", { reason: failure, email, submittedAt });

    // Second route so the owner still finds out: the contact workflow, with the same fields it expects.
    const alertFailure = await deliverToWebhook(process.env.N8N_CONTACT_WEBHOOK_URL, {
      name,
      email,
      companyOrProjectName: "Not provided",
      whatAreYouBuilding: leadPayload.whatAreYouBuilding,
      whatDoYouNeedHelpWith: "Not provided",
      timeline: "Not provided",
      budgetRange: "Not provided",
      // Neutral wording: the contact workflow might send this text back to the visitor.
      message: "Checklist download. The checklist notification did not go through, so it was sent through the contact form.",
      source: `${checklistSource} (notification failed)`,
      submittedAt,
    });

    if (alertFailure) {
      console.error("[lead-not-delivered] Checklist alert also failed", { reason: alertFailure, email, submittedAt });
    }
  });

  return NextResponse.json({ downloadUrl });
}
