import { NextResponse } from "next/server";
import { deliveryErrorMessage, freeReviewLimits } from "@/lib/form-fields";
import { deliverToWebhook, isValidEmail, readSubmission, rejectRequest } from "@/lib/form-server";

const freeMiniReviewSource = "Alkyora Free Mini Review";

export async function POST(request: Request) {
  const { values, rejection } = await readSubmission(request, "free-mini-review", freeReviewLimits);

  if (rejection) {
    return rejection;
  }

  const { name, email, linkToReview, whatDoYouWantReviewed } = values;

  if (!name || !email || !linkToReview || !whatDoYouWantReviewed) {
    return rejectRequest("Name, email, link to review, and what you want reviewed are required.");
  }

  if (!isValidEmail(email)) {
    return rejectRequest("Please enter a valid email address.");
  }

  const submittedAt = new Date().toISOString();
  const reviewPayload = {
    name,
    email,
    companyOrProjectName: values.companyOrProjectName || "Not provided",
    whatDidYouBuild: values.whatDidYouBuild || "Not provided",
    linkToReview,
    whatDoYouWantReviewed,
    isItLive: values.isItLive || "Not provided",
    message: values.message || "Not provided",
    source: freeMiniReviewSource,
    submittedAt,
  };

  // Never report success unless n8n accepted the data.
  const failure = await deliverToWebhook(process.env.N8N_FREE_REVIEW_WEBHOOK_URL, reviewPayload);

  if (failure) {
    console.error("[lead-not-delivered] Free mini review", { reason: failure, email, submittedAt });
    return rejectRequest(deliveryErrorMessage, 502);
  }

  return NextResponse.json({
    message: "Thank you. Your free mini review request was sent successfully.",
  });
}
