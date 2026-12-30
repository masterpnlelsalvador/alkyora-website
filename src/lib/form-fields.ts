// Shared by the browser forms and the API routes. No server secrets here.
import { contactEmail } from "@/lib/constants";

export const deliveryErrorMessage = `It didn't go through. Please write to me at ${contactEmail}.`;

// A field people never see. Only bots fill it in.
export const honeypotField = "hp_field";

// Maximum characters accepted per field.
// The n8n contact workflow rejects shorter messages, so the form asks for the same.
export const contactMessageMinLength = 5;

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

export const checklistLimits = {
  name: 100,
  email: 254,
  projectType: 80,
};
