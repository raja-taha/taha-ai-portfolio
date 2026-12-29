import { identityPillars } from "@/data/capabilities";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";

export function Identity() {
  return (
    <section className="border-b border-border py-20 md:py-28">
      <div className="section-pad">
        <div className="container-wide">
          <Reveal>
            <SectionHeading
              eyebrow="Engineering Identity"
              title="Three connected ways of working"
              description="A coherent practice spanning forward-deployed delivery, AI systems, and full-stack product engineering — not three disconnected titles."
            />
          </Reveal>

          <RevealGroup className="mt-14 grid gap-0 md:grid-cols-3">
            {identityPillars.map((pillar, index) => (
              <RevealItem key={pillar.id}>
                <article
                  className={`group relative h-full border border-border bg-bg-elevated/40 p-7 transition hover:bg-bg-soft/60 md:p-8 ${
                    index > 0 ? "md:-ml-px" : ""
                  }`}
                >
                  <div className="flex items-baseline justify-between gap-4">
                    <span className="font-mono text-xs text-accent">
                      {pillar.label}
                    </span>
                    <span className="h-px flex-1 bg-border transition group-hover:bg-accent/40" />
                  </div>
                  <h3 className="mt-6 text-xl font-semibold tracking-tight text-text">
                    {pillar.title}
                  </h3>
                  <p className="mt-4 text-sm leading-relaxed text-text-muted">
                    {pillar.description}
                  </p>
                  <ul className="mt-8 space-y-2">
                    {pillar.focus.map((item) => (
                      <li
                        key={item}
                        className="flex items-center gap-2 font-mono text-xs text-text-dim"
                      >
                        <span className="size-1 rounded-full bg-accent" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </article>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </div>
    </section>
  );
}
