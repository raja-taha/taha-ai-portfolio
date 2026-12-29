import { beyondCode } from "@/data/capabilities";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";

export function BeyondCode() {
  return (
    <section className="border-b border-border py-20 md:py-28">
      <div className="section-pad">
        <div className="container-wide grid gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <SectionHeading
              eyebrow="Beyond the Code"
              title="Curious outside the ticket queue"
              description="A concise personal layer — exploration that keeps engineering sharp without turning the portfolio into a lifestyle blog."
            />
          </Reveal>
          <RevealGroup className="grid gap-6 sm:grid-cols-2 lg:col-span-7">
            {beyondCode.map((item) => (
              <RevealItem key={item.title}>
                <article className="h-full border-l border-accent/30 pl-5">
                  <h3 className="text-base font-semibold text-text">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-text-muted">
                    {item.description}
                  </p>
                </article>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </div>
    </section>
  );
}
