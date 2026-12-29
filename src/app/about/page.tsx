import type { Metadata } from "next";
import { siteConfig } from "@/data/site";
import {
  certifications,
  education,
  experience,
  languages,
} from "@/data/experience";
import { principles } from "@/data/capabilities";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { ResumeMenu } from "@/components/layout/ResumeMenu";

export const metadata: Metadata = {
  title: "About",
  description: `About ${siteConfig.name} — Forward Deployed Engineer, AI & Automation Engineer, and Software Engineer.`,
};

export default function AboutPage() {
  return (
    <div className="border-b border-border">
      <section className="border-b border-border py-16 md:py-24">
        <div className="section-pad">
          <div className="container-wide grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="mono-label mb-4 text-accent">About</p>
              <h1 className="text-4xl font-semibold tracking-tight text-text sm:text-5xl">
                {siteConfig.name}
              </h1>
              <p className="mt-3 text-lg text-text-muted">
                {siteConfig.title}
                <span className="text-text-dim"> · </span>
                {siteConfig.subtitle}
              </p>
              <p className="mt-6 max-w-2xl text-base leading-relaxed text-text-muted">
                {siteConfig.tagline}
              </p>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-text-muted">
                With about two years of professional experience, I turn business
                requirements into working systems — from data models and API
                integrations to LLM/RAG features and AWS deployments. I&apos;ve
                built solutions for medical billing, legal document work, and
                multi-channel outreach using Python, FastAPI, Next.js, and
                modern automation tooling.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button href="/contact">Let&apos;s Talk</Button>
                <ResumeMenu variant="cta" />
              </div>
            </div>
            <aside className="lg:col-span-5">
              <div className="rounded-md border border-border bg-bg-elevated/50 p-6">
                <dl className="space-y-4 text-sm">
                  <div className="flex justify-between gap-4 border-b border-border pb-3">
                    <dt className="text-text-dim">Location</dt>
                    <dd className="text-right text-text">{siteConfig.location}</dd>
                  </div>
                  <div className="flex justify-between gap-4 border-b border-border pb-3">
                    <dt className="text-text-dim">Availability</dt>
                    <dd className="text-right text-accent">
                      {siteConfig.availability.label}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4 border-b border-border pb-3">
                    <dt className="text-text-dim">Email</dt>
                    <dd className="text-right text-text">
                      <a
                        href={`mailto:${siteConfig.email}`}
                        className="hover:text-accent"
                      >
                        {siteConfig.email}
                      </a>
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-text-dim">Focus</dt>
                    <dd className="max-w-[14rem] text-right text-text">
                      AI systems, automation, full-stack delivery
                    </dd>
                  </div>
                </dl>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <section className="border-b border-border py-16 md:py-20">
        <div className="section-pad">
          <div className="container-wide">
            <SectionHeading
              eyebrow="Philosophy"
              title="Engineering that starts with the problem"
              description="I prefer maintainable architecture, explicit security, and human approval for consequential AI actions. Tools follow the constraint."
            />
            <div className="mt-10 grid gap-6 sm:grid-cols-2">
              {principles.slice(0, 4).map((p, i) => (
                <article
                  key={p.title}
                  className="border border-border bg-bg-elevated/30 p-6"
                >
                  <p className="font-mono text-xs text-accent">
                    {String(i + 1).padStart(2, "0")}
                  </p>
                  <h3 className="mt-3 font-semibold text-text">{p.title}</h3>
                  <p className="mt-2 text-sm text-text-muted">{p.description}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-border py-16 md:py-20">
        <div className="section-pad">
          <div className="container-wide">
            <SectionHeading
              eyebrow="Career journey"
              title="From full-stack delivery to AI in production"
            />
            <ol className="mt-10 space-y-0">
              {experience.map((item, index) => (
                <li
                  key={item.id}
                  className={`grid gap-3 border border-border p-6 md:grid-cols-12 ${
                    index > 0 ? "-mt-px" : ""
                  }`}
                >
                  <p className="font-mono text-xs text-text-dim md:col-span-3">
                    {item.start} — {item.end}
                  </p>
                  <div className="md:col-span-9">
                    <h3 className="font-semibold text-text">
                      {item.role} · {item.organization}
                    </h3>
                    <p className="mt-2 text-sm text-text-muted">{item.summary}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="border-b border-border py-16 md:py-20">
        <div className="section-pad">
          <div className="container-wide grid gap-12 lg:grid-cols-2">
            <div>
              <SectionHeading eyebrow="Education" title={education.degree} />
              <p className="mt-4 text-sm text-text-muted">
                {education.institution}
              </p>
              <p className="mt-1 font-mono text-xs text-text-dim">
                {education.start} — {education.end}
              </p>
              <ul className="mt-6 space-y-2">
                {education.highlights.map((h) => (
                  <li key={h} className="text-sm leading-relaxed text-text-muted">
                    — {h}
                  </li>
                ))}
              </ul>
            </div>
            <div className="space-y-10">
              <div>
                <h3 className="mono-label mb-4">Certifications</h3>
                <ul className="space-y-3">
                  {certifications.map((c) => (
                    <li key={c.name} className="border-l border-border pl-4">
                      <p className="text-sm font-medium text-text">{c.name}</p>
                      <p className="text-xs text-text-dim">
                        {c.issuer} · {c.period}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="mono-label mb-4">Languages</h3>
                <ul className="space-y-2">
                  {languages.map((l) => (
                    <li key={l.name} className="text-sm text-text-muted">
                      <span className="text-text">{l.name}</span> — {l.level}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20">
        <div className="section-pad">
          <div className="container-narrow text-center">
            <h2 className="text-2xl font-semibold text-text sm:text-3xl">
              Working style
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-text-muted sm:text-base">
              I collaborate closely with product, analysts, and stakeholders —
              clarifying requirements, documenting decisions, and shipping
              systems that operations teams can actually run. Clear interfaces,
              honest status semantics, and measurable outcomes over theatrical
              demos.
            </p>
            <div className="mt-8 flex justify-center">
              <Button href="/experience" variant="outline">
                View experience timeline
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
