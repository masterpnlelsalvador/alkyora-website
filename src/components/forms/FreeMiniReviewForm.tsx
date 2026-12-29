"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import { Honeypot, postForm, PrivacyNote, useFillTimer } from "@/components/forms/form-guards";
import { deliveryErrorMessage, freeReviewLimits } from "@/lib/form-fields";

const buildOptions = [
  "AI website",
  "Landing page or funnel",
  "n8n automation",
  "Make/Zapier automation",
  "AI agent",
  "Internal workflow",
  "Other",
];

const liveOptions = ["Yes", "No", "Not yet"];

type SubmitStatus = "idle" | "submitting" | "success" | "error";

export function FreeMiniReviewForm() {
  const [status, setStatus] = useState<SubmitStatus>("idle");
  const [message, setMessage] = useState("");
  const getElapsedMs = useFillTimer();

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("submitting");
    setMessage("");

    const form = event.currentTarget;
    const { ok, result } = await postForm("/api/free-mini-review", form, getElapsedMs());

    // Only report success when the server confirms it.
    if (!ok || !result.message) {
      setStatus("error");
      setMessage(result.error ?? deliveryErrorMessage);
      return;
    }

    form.reset();
    setStatus("success");
    setMessage(result.message);
  }

  return (
    <form className="glass-border rounded-lg p-6" aria-label="Free Mini AI System Review form" method="post" onSubmit={handleSubmit}>
      <div className="grid gap-4 sm:grid-cols-2">
        <FormField label="Name" name="name" autoComplete="name" />
        <FormField label="Email" name="email" type="email" autoComplete="email" />
        <FormField
          label="Company or project name"
          name="companyOrProjectName"
          autoComplete="organization"
          required={false}
        />
        <SelectField label="What did you build?" name="whatDidYouBuild" options={buildOptions} />
        <FormField
          label="Link to review"
          name="linkToReview"
          type="url"
          placeholder="https://..."
          helperText="Public link only. Do not include private dashboards or restricted URLs."
        />
        <SelectField label="Is it live?" name="isItLive" options={liveOptions} />
      </div>

      <div className="mt-5 rounded-lg border border-cyan-300/20 bg-cyan-300/8 p-4">
        <p className="text-sm font-medium leading-6 text-cyan-100">
          No credentials required. This free mini review is based on public-facing pages, visible flows, and high-level context only.
        </p>
        <p className="mt-3 text-sm leading-6 text-slate-300">
          For your safety, do not submit passwords, API keys, private webhook URLs, customer data, login credentials, or sensitive internal information.
        </p>
      </div>

      <label className="mt-4 block">
        <span className="text-sm font-medium text-slate-200">What do you want reviewed?</span>
        <textarea
          required
          name="whatDoYouWantReviewed"
          rows={4}
          className="mt-2 w-full rounded-lg border border-white/12 bg-background px-4 py-3 text-white outline-none placeholder:text-slate-600 focus:border-accent"
          placeholder="Share the main flow, risk, or launch question you want a second look on."
        />
        <span className="mt-2 block text-xs leading-5 text-muted">
          Describe the system at a high level. Do not include confidential customer data, API keys, tokens, or private webhook URLs.
        </span>
      </label>

      <label className="mt-4 block">
        <span className="text-sm font-medium text-slate-200">Message / context</span>
        <textarea
          name="message"
          rows={4}
          className="mt-2 w-full rounded-lg border border-white/12 bg-background px-4 py-3 text-white outline-none placeholder:text-slate-600 focus:border-accent"
          placeholder="Optional context, tools used, or anything we should know before reviewing."
        />
      </label>

      <button
        type="submit"
        disabled={status === "submitting"}
        className="mt-6 inline-flex min-h-11 w-full items-center justify-center rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-background transition hover:bg-cyan-50 disabled:cursor-not-allowed disabled:opacity-70 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
      >
        {status === "submitting" ? "Requesting review..." : "Request Free Mini Review"}
      </button>
      <Honeypot />
      <PrivacyNote />

      {status === "success" ? (
        <p role="status" className="mt-4 rounded-lg border border-emerald-300/25 bg-emerald-300/10 p-4 text-sm leading-6 text-emerald-200">
          {message}
        </p>
      ) : null}
      {status === "error" ? (
        <p role="alert" className="mt-4 rounded-lg border border-red-300/25 bg-red-300/10 p-4 text-sm leading-6 text-red-200">
          {message}
        </p>
      ) : null}
    </form>
  );
}

function FormField({
  label,
  name,
  type = "text",
  autoComplete,
  placeholder,
  helperText,
  required = true,
}: {
  label: string;
  name: keyof typeof freeReviewLimits;
  type?: string;
  autoComplete?: string;
  placeholder?: string;
  helperText?: string;
  required?: boolean;
}) {
  return (
    <label className="block">
      <span className="text-sm font-medium text-slate-200">{label}</span>
      <input
        required={required}
        name={name}
        type={type}
        // No maxLength on the link: a cut link would be sent without the visitor noticing.
        maxLength={type === "url" ? undefined : freeReviewLimits[name]}
        autoComplete={autoComplete}
        placeholder={placeholder}
        className="mt-2 w-full rounded-lg border border-white/12 bg-background px-4 py-3 text-white outline-none placeholder:text-slate-600 focus:border-accent"
      />
      {helperText ? <span className="mt-2 block text-xs leading-5 text-muted">{helperText}</span> : null}
    </label>
  );
}

function SelectField({ label, name, options }: { label: string; name: string; options: string[] }) {
  return (
    <label className="block">
      <span className="text-sm font-medium text-slate-200">{label}</span>
      <select required name={name} className="mt-2 w-full rounded-lg border border-white/12 bg-background px-4 py-3 text-white outline-none focus:border-accent">
        {options.map((option) => (
          <option key={option}>{option}</option>
        ))}
      </select>
    </label>
  );
}
