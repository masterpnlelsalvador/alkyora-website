import { Container } from "@/components/ui/Container";
import type { LegalDocument } from "@/content/en/legal";
import { legalLastUpdated, privacyEmail } from "@/lib/constants";

export function LegalPage({ document }: { document: LegalDocument }) {
  return (
    <article className="py-20">
      <Container>
        <div className="max-w-3xl">
          <h1 className="text-4xl font-semibold tracking-tight text-white sm:text-5xl">{document.title}</h1>
          <p className="mt-4 text-sm text-muted">Last updated: {legalLastUpdated}</p>
          {document.sections.map((section) => (
            <section key={section.title} className="mt-10">
              <h2 className="text-xl font-semibold text-white">{section.title}</h2>
              {section.items ? (
                <ul className="mt-4 list-disc space-y-3 pl-5 leading-7 text-slate-300">
                  {section.items.map((item) => (
                    <li key={item.label}>
                      <strong className="font-semibold text-white">{item.label}</strong> {item.text}
                    </li>
                  ))}
                </ul>
              ) : null}
              {section.paragraphs?.map((paragraph) => (
                <p key={paragraph} className="mt-4 leading-8 text-slate-300">
                  {withEmailLink(paragraph)}
                </p>
              ))}
            </section>
          ))}
        </div>
      </Container>
    </article>
  );
}

// Turns every mention of the privacy email into a mail link.
function withEmailLink(text: string) {
  return text.split(privacyEmail).flatMap((part, index) =>
    index === 0
      ? [part]
      : [
          <a key={index} href={`mailto:${privacyEmail}`} className="text-white underline underline-offset-4 hover:text-cyan-100">
            {privacyEmail}
          </a>,
          part,
        ],
  );
}
