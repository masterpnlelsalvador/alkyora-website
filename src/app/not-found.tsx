import Link from "next/link";
import { ActionLink } from "@/components/home/ActionLink";
import { Container } from "@/components/ui/Container";
import { notFound } from "@/content/en/home";

export default function NotFound() {
  return (
    <section className="home bg-white">
      <Container className="py-20 sm:py-28">
        <p className="text-sm font-semibold text-violet">404</p>
        <h1 className="mt-3 text-[2.4rem] leading-[1.03] font-semibold uppercase sm:text-6xl">{notFound.title}</h1>
        <p className="mt-5 max-w-xl text-base leading-7 sm:text-lg">{notFound.copy}</p>
        <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
          <ActionLink className="w-full sm:w-auto" />
          <Link href="/" className="text-center font-semibold text-ink underline underline-offset-4 hover:text-violet">
            {notFound.homeLabel}
          </Link>
        </div>
      </Container>
    </section>
  );
}
