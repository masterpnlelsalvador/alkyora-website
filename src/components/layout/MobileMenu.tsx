"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { action } from "@/content/en/home";
import { navigation } from "@/content/en/navigation";

// Phone menu: covers the whole screen, with big links. Closes when a link is tapped,
// so jumping to a section of the same page does not leave the menu on top of it.
export function MobileMenu() {
  const menuRef = useRef<HTMLDetailsElement>(null);
  const close = () => menuRef.current?.removeAttribute("open");

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape" && menuRef.current?.open) {
        menuRef.current.removeAttribute("open");
        menuRef.current.querySelector("summary")?.focus();
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <details ref={menuRef} className="group md:hidden">
      <summary className="flex min-h-11 cursor-pointer list-none items-center rounded-md border border-white/20 px-4 text-sm font-semibold text-white marker:hidden">
        <span className="group-open:hidden">Menu</span>
        <span className="hidden group-open:inline">Close</span>
      </summary>
      <nav aria-label="Phone navigation" className="fixed inset-x-0 top-16 bottom-0 overflow-y-auto bg-[#0b1020] px-5 pt-6 pb-10">
        {navigation.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            onClick={close}
            className="font-display block border-b border-white/10 py-4 text-3xl font-semibold text-white uppercase"
          >
            {item.label}
          </Link>
        ))}
        <Link
          href={action.href}
          onClick={close}
          className="mt-8 flex min-h-12 items-center justify-center rounded-md bg-white px-5 text-base font-semibold text-[#0b1020]"
        >
          {action.label}
        </Link>
        <a href="https://es.alkyora.com" lang="es" className="mt-6 block text-base font-semibold text-slate-300">
          Versión en español
        </a>
      </nav>
    </details>
  );
}
