"use client";

import { useState } from "react";
import type { MouseEvent } from "react";
import { tools } from "@/content/en/home";

// A strip that keeps moving, with a pause button (anything that moves for more than 5 seconds needs one).
// The same button pauses every looping animation on the page.
export function ToolsStrip() {
  const [paused, setPaused] = useState(false);

  function toggle(event: MouseEvent<HTMLButtonElement>) {
    const next = !paused;
    setPaused(next);
    event.currentTarget.closest(".home")?.setAttribute("data-motion", next ? "paused" : "playing");
  }

  // Two copies side by side, so the loop has no gap.
  const row = (hidden: boolean) => (
    <ul className="flex shrink-0 items-center gap-10 pr-10" aria-hidden={hidden || undefined}>
      {tools.items.map((tool) => (
        <li key={tool} className="font-display text-xl font-semibold whitespace-nowrap text-ink/70 uppercase sm:text-2xl">
          {tool}
        </li>
      ))}
    </ul>
  );

  return (
    <section aria-label={tools.label} className="border-b border-line bg-white py-5">
      <div className="mx-auto flex max-w-7xl items-center gap-4 px-5 sm:px-6 lg:px-8">
        <p className="hidden shrink-0 text-sm font-semibold text-violet md:block">{tools.label}</p>
        <div className="tools-mask min-w-0 flex-1 overflow-hidden">
          <div className="tools-track ambient flex w-max">
            {row(false)}
            {row(true)}
          </div>
        </div>
        <button
          type="button"
          onClick={toggle}
          aria-pressed={paused}
          className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-line text-ink transition hover:border-violet hover:text-violet"
        >
          <span className="sr-only">{paused ? "Play animations" : "Pause animations"}</span>
          {paused ? (
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden="true">
              <path d="M8 5.5v13l11-6.5z" />
            </svg>
          ) : (
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden="true">
              <path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" />
            </svg>
          )}
        </button>
      </div>
    </section>
  );
}
