"use client";

import { useEffect, useRef, useState } from "react";
import type { FormEvent, Ref } from "react";
import { Honeypot, postForm, PrivacyNote, useFillTimer } from "@/components/forms/form-guards";
import { contactLimits, deliveryErrorMessage } from "@/lib/form-fields";
import { prefillEvent, type Prefill } from "@/lib/prefill";

// Same offer as es.alkyora.com. The home page guide and scenarios pick one of these.
const needOptions = ["Not sure yet", "Alkyora SmartWeb", "Alkyora Automations", "Complete system", "Monitoring"];

type SubmitStatus = "idle" | "submitting" | "success" | "error";

export function ContactForm() {
  const [status, setStatus] = useState<SubmitStatus>("idle");
  const [message, setMessage] = useState("");
  const getElapsedMs = useFillTimer();
  const needRef = useRef<HTMLSelectElement>(null);
  const messageRef = useRef<HTMLTextAreaElement>(null);
  const nameRef = useRef<HTMLInputElement>(null);
  const lastPrefill = useRef("");

  // The home page can open this form with the visitor's choice already written.
  useEffect(() => {
    function handlePrefill(event: Event) {
      const { need, message } = (event as CustomEvent<Prefill>).detail;
      if (need && needRef.current && needOptions.includes(need)) needRef.current.value = need;
      const field = messageRef.current;
      if (field) {
        // Swap only our own earlier text. Whatever the visitor typed stays, above ours.
        let typed = field.value;
        if (lastPrefill.current && typed.endsWith(lastPrefill.current)) {
          typed = typed.slice(0, -lastPrefill.current.length);
        }
        typed = typed.trimEnd();
        field.value = (typed ? `${typed}\n\n${message}` : message).slice(0, contactLimits.message);
        lastPrefill.current = message;
      }
      nameRef.current?.focus({ preventScroll: true });
    }

    window.addEventListener(prefillEvent, handlePrefill);
    return () => window.removeEventListener(prefillEvent, handlePrefill);
  }, []);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("submitting");
    setMessage("");

    const form = event.currentTarget;
    const { ok, result } = await postForm("/api/contact", form, getElapsedMs());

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
    <form id="book-form" className="glass-border scroll-mt-20 rounded-lg p-5 sm:p-6" aria-label="Free diagnosis form" method="post" onSubmit={handleSubmit}>
      <div className="grid gap-4 sm:grid-cols-2">
        <FormField label="Name" name="name" autoComplete="name" inputRef={nameRef} />
        <FormField label="Email" name="email" type="email" autoComplete="email" />
        <FormField label="Business name or website (optional)" name="company" autoComplete="organization" required={false} />
        <SelectField label="What do you need?" name="help" options={needOptions} selectRef={needRef} />
      </div>
      <label className="mt-4 block">
        <span className="text-sm font-medium text-slate-200">What&apos;s happening right now?</span>
        <textarea
          ref={messageRef}
          required
          name="message"
          maxLength={contactLimits.message}
          rows={4}
          className="mt-2 w-full rounded-lg border border-white/12 bg-background px-4 py-3 text-white outline-none focus:border-accent"
        />
      </label>
      <button
        type="submit"
        disabled={status === "submitting"}
        className="mt-6 inline-flex min-h-12 w-full items-center justify-center rounded-md bg-white px-5 py-2.5 text-sm font-semibold text-background transition hover:bg-cyan-50 disabled:cursor-not-allowed disabled:opacity-70 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
      >
        {status === "submitting" ? "Sending..." : "Book my free diagnosis"}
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
  required = true,
  inputRef,
}: {
  label: string;
  name: keyof typeof contactLimits;
  type?: string;
  autoComplete?: string;
  required?: boolean;
  inputRef?: Ref<HTMLInputElement>;
}) {
  return (
    <label className="block min-w-0">
      <span className="text-sm font-medium text-slate-200">{label}</span>
      <input
        ref={inputRef}
        required={required}
        name={name}
        type={type}
        maxLength={contactLimits[name]}
        autoComplete={autoComplete}
        className="mt-2 w-full rounded-lg border border-white/12 bg-background px-4 py-3 text-white outline-none focus:border-accent"
      />
    </label>
  );
}

function SelectField({
  label,
  name,
  options,
  required = true,
  selectRef,
}: {
  label: string;
  name: string;
  options: string[];
  required?: boolean;
  selectRef?: Ref<HTMLSelectElement>;
}) {
  return (
    <label className="block min-w-0">
      <span className="text-sm font-medium text-slate-200">{label}</span>
      <select ref={selectRef} required={required} name={name} className="mt-2 w-full rounded-lg border border-white/12 bg-background px-4 py-3 text-white outline-none focus:border-accent">
        {options.map((option) => (
          <option key={option}>{option}</option>
        ))}
      </select>
    </label>
  );
}
