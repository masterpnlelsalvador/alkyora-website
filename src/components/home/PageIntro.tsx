import { Container } from "@/components/ui/Container";
import { ActionLink } from "@/components/home/ActionLink";

// Top of the inner pages: same type and colors as the home page, one action.
export function PageIntro({
  eyebrow,
  title,
  intro,
  showAction = true,
  actionHref,
}: {
  eyebrow: string;
  title: string;
  intro?: string;
  showAction?: boolean;
  actionHref?: string;
}) {
  return (
    <section className="border-b border-line bg-white">
      <Container className="pt-12 pb-10 sm:pt-16 sm:pb-14">
        <p className="rise-in text-sm font-semibold text-violet">{eyebrow}</p>
        <h1 className="rise-in mt-3 max-w-4xl text-[2.4rem] leading-[1.03] font-semibold uppercase sm:text-6xl" style={{ animationDelay: "0.1s" }}>
          {title}
        </h1>
        {intro ? (
          <p className="rise-in mt-5 max-w-2xl text-base leading-7 sm:text-lg sm:leading-8" style={{ animationDelay: "0.2s" }}>
            {intro}
          </p>
        ) : null}
        {showAction ? (
          <div className="rise-in mt-7" style={{ animationDelay: "0.3s" }}>
            <ActionLink href={actionHref} className="w-full sm:w-auto" />
          </div>
        ) : null}
      </Container>
    </section>
  );
}
