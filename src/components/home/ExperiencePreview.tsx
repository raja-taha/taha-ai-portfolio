import Link from "next/link";
import { experience } from "@/data/experience";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";

export function ExperiencePreview() {
  return (
    <section className="border-b border-border py-20 md:py-28">
      <div className="section-pad">
        <div className="container-wide">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <Reveal>
              <SectionHeading
                eyebrow="Experience"
                title="Career timeline"
                description="Roles spanning software engineering, AI delivery, and full-stack product work."
              />
            </Reveal>
            <Reveal delay={0.08}>
              <Button href="/experience" variant="outline">
                Full experience
              </Button>
            </Reveal>
          </div>

          <RevealGroup className="mt-12 space-y-0">
            {experience.map((item, index) => (
              <RevealItem key={item.id}>
                <article
                  className={`grid gap-4 border border-border p-6 md:grid-cols-12 md:gap-8 md:p-8 ${
                    index > 0 ? "-mt-px" : ""
                  }`}
                >
                  <div className="md:col-span-3">
                    <p className="font-mono text-xs text-text-dim">
                      {item.start} — {item.end}
                    </p>
                    {item.current ? (
                      <span className="mt-2 inline-block rounded border border-accent/30 bg-accent-dim px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-accent">
                        Current
                      </span>
                    ) : null}
                  </div>
                  <div className="md:col-span-5">
                    <h3 className="text-lg font-semibold text-text">
                      {item.role}
                    </h3>
                    <p className="mt-1 text-sm text-text-muted">
                      {item.organization} · {item.location}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-text-muted">
                      {item.summary}
                    </p>
                  </div>
                  <div className="md:col-span-4">
                    <ul className="flex flex-wrap gap-2">
                      {item.technologies.slice(0, 6).map((tech) => (
                        <li
                          key={tech}
                          className="rounded border border-border px-2 py-1 font-mono text-[10px] text-text-dim"
                        >
                          {tech}
                        </li>
                      ))}
                    </ul>
                    <Link
                      href="/experience"
                      className="mt-4 inline-block text-sm text-accent transition hover:underline"
                    >
                      View contributions →
                    </Link>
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
