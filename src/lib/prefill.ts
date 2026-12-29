// One action on the home page: the booking form at /#book.
// Scenario rows and the "Which one do I need?" guide open that same form with the text already written.

export const prefillEvent = "alkyora:prefill";

export type Prefill = {
  need?: string;
  message: string;
};

export function openBooking(detail: Prefill) {
  window.dispatchEvent(new CustomEvent<Prefill>(prefillEvent, { detail }));
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  (document.getElementById("book-form") ?? document.getElementById("book"))?.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
}
