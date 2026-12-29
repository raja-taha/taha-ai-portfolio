import type { Metadata } from "next";
import {
  certifications,
  education,
  experience,
} from "@/data/experience";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { ResumeMenu } from "@/components/layout/ResumeMenu";

export const metadata: Metadata = {
  title: "Experience",
  description:
    "Professional timeline — Software Engineer at Vorixa Solutions, Junior AI Engineer at CareCloud, Full Stack Engineer at CortechSols.",
};

export default function ExperiencePage() {
  return (
    <div className="border-b border-border">
      <section className="border-b border-border py-16 md:py-24">
        <div className="section-pad">
          <div className="container-wide flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <SectionHeading
              eyebrow="Experience"
              title="Professional timeline"
              description="Roles, responsibilities, technologies, and contributions — sourced from verified resume history."
            />
            <ResumeMenu variant="cta" />
          </div>
        </div>
      </section>

      <section className="border-b border-border py-10 md:py-14">
        <div className="section-pad">
          <div className="container-wide space-y-0">
            {experience.map((item, index) => (
              <article
                key={item.id}
                className={`border border-border p-6 md:p-10 ${
                  index > 0 ? "-mt-px" : ""
                }`}
              >
                <div className="grid gap-8 lg:grid-cols-12">
                  <div className="lg:col-span-3">
                    <p className="font-mono text-xs text-text-dim">
                      {item.start} — {item.end}
                    </p>
                    {item.current ? (
                      <span className="mt-3 inline-block rounded border border-accent/30 bg-accent-dim px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-accent">
                        Current
                      </span>
                    ) : null}
                    <p className="mt-4 text-sm text-text-muted">
                      {item.location}
                    </p>
                  </div>
                  <div className="lg:col-span-9">
                    <h2 className="text-2xl font-semibold text-text">
                      {item.role}
                    </h2>
                    <p className="mt-1 text-text-muted">{item.organization}</p>
                    <p className="mt-4 text-sm leading-relaxed text-text-muted">
                      {item.summary}
                    </p>

                    <h3 className="mono-label mt-8 mb-3">Responsibilities</h3>
                    <ul className="space-y-2">
                      {item.responsibilities.map((r) => (
                        <li
                          key={r}
                          className="flex gap-3 text-sm leading-relaxed text-text-muted"
                        >
                          <span className="mt-2 size-1 shrink-0 rounded-full bg-accent" />
                          {r}
                        </li>
                      ))}
                    </ul>

                    <h3 className="mono-label mt-8 mb-3">Key contributions</h3>
                    <ul className="grid gap-2 sm:grid-cols-3">
                      {item.contributions.map((c) => (
                        <li
                          key={c}
                          className="border border-border bg-bg-elevated/40 p-3 text-sm text-text-muted"
                        >
                          {c}
                        </li>
                      ))}
                    </ul>

                    <h3 className="mono-label mt-8 mb-3">Technologies</h3>
                    <ul className="flex flex-wrap gap-2">
                      {item.technologies.map((t) => (
                        <li
                          key={t}
                          className="rounded border border-border px-2.5 py-1 font-mono text-[11px] text-text-dim"
                        >
                          {t}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20">
        <div className="section-pad">
          <div className="container-wide grid gap-10 lg:grid-cols-2">
            <div>
              <h2 className="text-xl font-semibold text-text">Education</h2>
              <p className="mt-3 font-medium text-text">{education.degree}</p>
              <p className="mt-1 text-sm text-text-muted">
                {education.institution}
              </p>
              <p className="mt-1 font-mono text-xs text-text-dim">
                {education.start} — {education.end}
              </p>
              <ul className="mt-4 space-y-2">
                {education.highlights.map((h) => (
                  <li key={h} className="text-sm text-text-muted">
                    — {h}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="text-xl font-semibold text-text">
                Certifications
              </h2>
              <ul className="mt-4 space-y-4">
                {certifications.map((c) => (
                  <li key={c.name} className="border-l border-accent/30 pl-4">
                    <p className="font-medium text-text">{c.name}</p>
                    <p className="text-sm text-text-muted">
                      {c.issuer} · {c.period}
                    </p>
                  </li>
                ))}
              </ul>
              <div className="mt-8">
                <Button href="/contact">Discuss a role</Button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
