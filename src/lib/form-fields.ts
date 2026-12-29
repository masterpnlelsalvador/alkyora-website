// Shared by the browser forms and the API routes. No server secrets here.
import { contactEmail } from "@/lib/constants";

export const deliveryErrorMessage = `It didn't go through. Please write to me at ${contactEmail}.`;

// A field people never see. Only bots fill it in.
export const honeypotField = "hp_field";

// Maximum characters accepted per field.
export const contactLimits = {
  name: 100,
  email: 254,
  company: 150,
  projectType: 80,
  help: 80,
  timeline: 80,
  budget: 80,
  message: 3000,
};

export const freeReviewLimits = {
  name: 100,
  email: 254,
  companyOrProjectName: 150,
  whatDidYouBuild: 80,
  linkToReview: 500,
  whatDoYouWantReviewed: 3000,
  isItLive: 80,
  message: 3000,
};

export const checklistLimits = {
  name: 100,
  email: 254,
  projectType: 80,
};
