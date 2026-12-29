"use client";

import { useEffect } from "react";

// Brings the home page to life:
// - [data-reveal] elements rise into place when they enter the screen (delay with --d).
// - [data-progress] elements get --progress (0 to 1) as they scroll through the screen,
//   and [data-progress-count="N"] inside them shows how many of N steps are done.
// Without JavaScript, or with "reduce motion" on, everything is simply visible and still.
export function MotionRoot() {
  useEffect(() => {
    const root = document.querySelector<HTMLElement>(".home");
    if (!root || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const items = Array.from(root.querySelectorAll<HTMLElement>("[data-reveal]"));
    const inView = (el: HTMLElement) => {
      const rect = el.getBoundingClientRect();
      return rect.top < window.innerHeight && rect.bottom > 0;
    };

    // What is already on screen stays visible, so nothing flashes on load.
    items.forEach((el) => {
      if (inView(el)) el.classList.add("is-visible");
    });
    root.classList.add("motion-ready");

    // Checked on every scroll (not with IntersectionObserver, which browsers may pause),
    // so nothing can stay hidden after it has been on screen.
    let pending = items.filter((el) => !el.classList.contains("is-visible"));
    const reveal = () => {
      const line = window.innerHeight * 0.92;
      pending = pending.filter((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top < line && rect.bottom > 0) {
          el.classList.add("is-visible");
          return false;
        }
        // Already scrolled past it (a jump to a lower section): show it too.
        if (rect.bottom <= 0) {
          el.classList.add("is-visible");
          return false;
        }
        return true;
      });
    };

    const tracked = Array.from(root.querySelectorAll<HTMLElement>("[data-progress]"));
    let frame = 0;
    const update = () => {
      frame = 0;
      reveal();
      tracked.forEach((el) => {
        const rect = el.getBoundingClientRect();
        const start = window.innerHeight * 0.85;
        const total = rect.height + start - window.innerHeight * 0.35;
        const progress = Math.min(1, Math.max(0, (start - rect.top) / total));
        el.style.setProperty("--progress", progress.toFixed(3));
        el.querySelectorAll<HTMLElement>("[data-progress-count]").forEach((counter) => {
          const steps = Number(counter.dataset.progressCount);
          counter.textContent = String(Math.round(progress * steps));
        });
      });
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return null;
}
