import { principles } from "@/data/capabilities";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";

export function Principles() {
  return (
    <section className="border-b border-border py-20 md:py-28">
      <div className="section-pad">
        <div className="container-wide">
          <Reveal>
            <SectionHeading
              eyebrow="Engineering Principles"
              title="How I decide what to build — and what not to"
              description="Editorial principles that keep systems honest, maintainable, and useful under real constraints."
            />
          </Reveal>

          <RevealGroup className="mt-14 grid gap-x-10 gap-y-0 sm:grid-cols-2">
            {principles.map((principle, index) => (
              <RevealItem key={principle.title}>
                <article className="border-t border-border py-7">
                  <div className="flex items-start gap-4">
                    <span className="font-mono text-xs text-accent">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <h3 className="text-lg font-semibold tracking-tight text-text">
                        {principle.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-text-muted">
                        {principle.description}
                      </p>
                    </div>
                  </div>
                </article>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </div>
    </section>
  );
}
