import { Container } from "@/components/ui/Container";
import type { LegalDocument } from "@/content/en/legal";
import { legalLastUpdated, privacyEmail } from "@/lib/constants";

export function LegalPage({ document }: { document: LegalDocument }) {
  return (
    <article className="home bg-white py-12 sm:py-20">
      <Container>
        <div className="max-w-3xl">
          <h1 className="text-[2.4rem] leading-[1.03] font-semibold uppercase sm:text-6xl">{document.title}</h1>
          <p className="mt-4 text-sm text-ink-muted">Last updated: {legalLastUpdated}</p>
          {document.sections.map((section) => (
            <section key={section.title} className="mt-10">
              <h2 className="text-2xl font-semibold uppercase">{section.title}</h2>
              {section.items ? (
                <ul className="mt-4 list-disc space-y-3 pl-5 leading-7 text-ink-text">
                  {section.items.map((item) => (
                    <li key={item.label}>
                      <strong className="font-semibold text-ink">{item.label}</strong> {item.text}
                    </li>
                  ))}
                </ul>
              ) : null}
              {section.paragraphs?.map((paragraph) => (
                <p key={paragraph} className="mt-4 leading-8 text-ink-text">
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
          <a key={index} href={`mailto:${privacyEmail}`} className="font-semibold text-violet underline underline-offset-4">
            {privacyEmail}
          </a>,
          part,
        ],
  );
}
