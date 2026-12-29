import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

export function PlaceholderPage({ title, copy }: { title: string; copy: string }) {
  return (
    <section className="py-24">
      <Container>
        <h1 className="max-w-3xl text-5xl font-semibold tracking-tight text-white">{title}</h1>
        <p className="mt-6 max-w-2xl text-lg leading-8 text-muted">{copy}</p>
        <Button href="/contact" className="mt-8">
          Request a Review
        </Button>
      </Container>
    </section>
  );
}
