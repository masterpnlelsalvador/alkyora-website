import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { footerNavigation } from "@/content/en/navigation";
import { contactEmail } from "@/lib/constants";

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#070b17]">
      <Container className="py-12">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_2fr]">
          <div>
            <p className="font-display text-xl font-semibold tracking-[0.12em] text-white">&lt;ALKYORA&gt;</p>
            <p className="mt-4 max-w-sm text-sm leading-7 text-slate-400">
              Websites and n8n automations for small businesses. Built by Diego Rivas in El Salvador.
            </p>
            <a href={`mailto:${contactEmail}`} className="mt-4 inline-block text-sm text-slate-200 underline underline-offset-4 transition hover:text-white">
              {contactEmail}
            </a>
          </div>
          <div className="grid gap-8 sm:grid-cols-3">
            {Object.entries(footerNavigation).map(([group, links]) => (
              <div key={group}>
                <h2 className="text-xs font-semibold tracking-[0.18em] text-slate-400 uppercase">{group}</h2>
                <div className="mt-4 space-y-3">
                  {links.map((link) => (
                    <Link key={link.label} href={link.href} className="block text-sm text-slate-300 transition hover:text-white">
                      {link.label}
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
        <p className="mt-10 border-t border-white/10 pt-6 text-xs leading-5 text-slate-400">
          &copy; {new Date().getFullYear()} Alkyora. Websites and automations, checked before launch. Not a replacement for formal compliance work or penetration testing.
        </p>
      </Container>
    </footer>
  );
}
