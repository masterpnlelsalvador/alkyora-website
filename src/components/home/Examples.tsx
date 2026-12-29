import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { delay } from "@/components/home/motion";
import { ExternalIcon } from "@/components/home/icons";
import { examples } from "@/content/en/home";

// Proof: real example sites, always presented as examples, never as clients.
export function Examples() {
  return (
    <section id="examples" className="bg-pearl py-12 sm:py-24">
      <Container>
        <div className="max-w-2xl" data-reveal>
          <p className="text-sm font-semibold text-violet">{examples.eyebrow}</p>
          <h2 className="mt-3 text-[2rem] leading-[1.05] font-semibold uppercase sm:text-5xl">{examples.title}</h2>
          <p className="mt-4 text-base leading-7 sm:text-lg sm:leading-8">{examples.intro}</p>
        </div>

        <ul className="mt-10 grid gap-8 lg:grid-cols-2 lg:gap-10">
          {examples.items.map((item, index) => {
            const live = item.status === "Live";
            return (
              <li key={item.name} className="grid grid-cols-[8.5rem_1fr] items-start gap-5 sm:grid-cols-[12rem_1fr] sm:gap-7">
                <div data-reveal="tilt" style={delay(index * 160)} className="overflow-hidden rounded-[1.4rem] border-[6px] border-ink bg-ink shadow-[0_24px_50px_-28px_rgba(11,16,32,0.6)] sm:rounded-[1.8rem] sm:border-8">
                  <Image
                    src={item.image}
                    alt={item.alt}
                    width={563}
                    height={1218}
                    sizes="(min-width: 640px) 12rem, 8.5rem"
                    className="aspect-[9/17] h-auto w-full object-cover object-top"
                  />
                </div>
                <div data-reveal style={delay(index * 160 + 120)} className="min-w-0 pt-1">
                  <span
                    className={`inline-flex items-center gap-2 rounded-full px-2.5 py-1 text-xs font-semibold ${
                      live ? "bg-emerald-100 text-emerald-800" : "bg-amber-100 text-amber-900"
                    }`}
                  >
                    <span className={`h-1.5 w-1.5 rounded-full ${live ? "bg-emerald-600" : "bg-amber-600"}`} />
                    {item.status}
                  </span>
                  <h3 className="mt-3 text-2xl leading-tight font-semibold sm:text-3xl">{item.name}</h3>
                  <p className="mt-2 leading-7">{item.copy}</p>
                  {item.link ? (
                    <a
                      href={item.link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-4 inline-flex min-h-11 items-center gap-2 font-semibold text-violet underline underline-offset-4 hover:text-[#5b21b6]"
                    >
                      {item.link.label}
                      <ExternalIcon className="h-4 w-4" />
                      <span className="sr-only">(opens in a new tab)</span>
                    </a>
                  ) : null}
                </div>
              </li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}
