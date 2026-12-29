"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { honeypotField } from "@/lib/form-fields";

// Measures how long the form has been open, to spot instant bot submissions.
export function useFillTimer() {
  const openedAt = useRef(0);

  useEffect(() => {
    openedAt.current = performance.now();
  }, []);

  return () => Math.round(performance.now() - openedAt.current);
}

export async function postForm(url: string, form: HTMLFormElement, elapsedMs: number) {
  try {
    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...Object.fromEntries(new FormData(form)), elapsedMs }),
    });
    const result = (await response.json()) as { message?: string; error?: string; downloadUrl?: string };

    return { ok: response.ok, result };
  } catch {
    // No connection, or an answer that is not from our API.
    return { ok: false, result: {} as { message?: string; error?: string; downloadUrl?: string } };
  }
}

export function Honeypot() {
  return (
    <div className="absolute -left-[9999px] h-px w-px overflow-hidden" aria-hidden="true">
      <label>
        Leave this field empty
        <input type="text" name={honeypotField} tabIndex={-1} autoComplete="off" data-1p-ignore data-lpignore="true" />
      </label>
    </div>
  );
}

export function PrivacyNote() {
  return (
    <p className="mt-4 text-xs leading-5 text-muted">
      We use these details only to answer your request. See our{" "}
      <Link href="/privacy" className="text-slate-200 underline underline-offset-2 hover:text-white">
        Privacy Policy
      </Link>
      .
    </p>
  );
}
