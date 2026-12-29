"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import { Honeypot, postForm, PrivacyNote, useFillTimer } from "@/components/forms/form-guards";
import { Container } from "@/components/ui/Container";
import { checklistLimits, deliveryErrorMessage } from "@/lib/form-fields";

const fieldClass =
  "mt-2 w-full rounded-lg border border-line bg-white px-4 py-3 text-ink outline-none focus:border-violet";

export function LeadMagnetSection() {
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const getElapsedMs = useFillTimer();

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("submitting");

    const form = event.currentTarget;
    const { ok, result } = await postForm("/api/checklist-lead", form, getElapsedMs());

    if (!ok || !result.downloadUrl) {
      setErrorMessage(result.error ?? deliveryErrorMessage);
      setStatus("error");
      return;
    }

    const link = document.createElement("a");
    link.href = result.downloadUrl;
    link.download = "ai-automation-security-checklist.pdf";
    document.body.appendChild(link);
    link.click();
    link.remove();
    form.reset();
    setStatus("success");
  }

  return (
    <section className="bg-pearl py-12 sm:py-20">
      <Container>
        <form
          data-reveal
          className="max-w-xl space-y-4 rounded-xl border border-line bg-white p-5 sm:p-8"
          aria-label="AI Automation Security Checklist form"
          method="post"
          onSubmit={handleSubmit}
        >
          <h2 className="text-2xl leading-tight font-semibold uppercase sm:text-3xl">Get the checklist</h2>
          <FormField label="Name" name="name" />
          <FormField label="Email" name="email" type="email" />
          <label className="block">
            <span className="text-sm font-semibold text-ink">What are you building?</span>
            <select name="projectType" className={fieldClass}>
              <option>AI website</option>
              <option>Landing page or funnel</option>
              <option>n8n automation</option>
              <option>Make/Zapier automation</option>
              <option>AI agent</option>
              <option>Internal workflow</option>
              <option>Not sure yet</option>
            </select>
          </label>
          <button
            type="submit"
            disabled={status === "submitting"}
            className="inline-flex min-h-12 w-full items-center justify-center rounded-md bg-violet px-6 text-base font-semibold text-white transition hover:bg-[#5b21b6] disabled:opacity-70"
          >
            {status === "submitting" ? "Preparing download..." : "Download the checklist"}
          </button>
          <Honeypot />
          <PrivacyNote />
          {status === "success" ? (
            <p role="status" className="text-sm leading-6 font-semibold text-emerald-700">
              Your checklist download has started. Check your downloads folder.
            </p>
          ) : null}
          {status === "error" ? (
            <p role="alert" className="text-sm leading-6 font-semibold text-red-700">
              {errorMessage}
            </p>
          ) : null}
        </form>
      </Container>
    </section>
  );
}

function FormField({ label, name, type = "text" }: { label: string; name: keyof typeof checklistLimits; type?: string }) {
  return (
    <label className="block">
      <span className="text-sm font-semibold text-ink">{label}</span>
      <input required name={name} type={type} maxLength={checklistLimits[name]} className={fieldClass} />
    </label>
  );
}
