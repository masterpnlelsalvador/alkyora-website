import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { MobileMenu } from "@/components/layout/MobileMenu";
import { Navigation } from "@/components/layout/Navigation";
import { action } from "@/content/en/home";

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#0b1020]">
      <Container className="flex h-16 items-center justify-between gap-4">
        <Link href="/" className="font-display text-xl font-semibold tracking-[0.12em] text-white" aria-label="Alkyora home">
          &lt;ALKYORA&gt;
        </Link>
        <Navigation />
        <div className="hidden items-center gap-5 md:flex">
          <a href="https://es.alkyora.com" lang="es" className="text-sm font-semibold text-slate-300 transition hover:text-white">
            ES
          </a>
          <Link
            href={action.href}
            className="inline-flex min-h-10 items-center rounded-md bg-white px-4 text-sm font-semibold whitespace-nowrap text-[#0b1020] transition hover:bg-slate-200"
          >
            {action.label}
          </Link>
        </div>
        <MobileMenu />
      </Container>
    </header>
  );
}
