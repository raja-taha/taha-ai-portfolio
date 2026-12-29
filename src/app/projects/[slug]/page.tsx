import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { projects as staticProjects } from "@/data/projects";
import { Button } from "@/components/ui/Button";
import {
  getPublishedProjectBySlug,
  getPublishedProjects,
} from "@/lib/cms/public";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return staticProjects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = await getPublishedProjectBySlug(slug);
  if (!project) return { title: "Project" };
  return {
    title: project.title,
    description: project.summary,
  };
}

export default async function ProjectCaseStudyPage({ params }: Props) {
  const { slug } = await params;
  const project = await getPublishedProjectBySlug(slug);
  if (!project) notFound();

  const all = await getPublishedProjects();
  const idx = all.findIndex((p) => p.slug === slug);
  const next = all[(idx + 1) % Math.max(all.length, 1)] ?? project;

  return (
    <article className="border-b border-border">
      <header className="border-b border-border py-14 md:py-20">
        <div className="section-pad">
          <div className="container-wide">
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 text-sm text-text-muted transition hover:text-text"
            >
              <ArrowLeft className="size-4" />
              All projects
            </Link>
            <p
              className="mt-8 font-mono text-xs uppercase tracking-[0.16em]"
              style={{ color: project.accent }}
            >
              Project {project.number} · {project.categoryLabel}
            </p>
            <h1 className="mt-4 max-w-3xl text-4xl font-semibold tracking-tight text-text sm:text-5xl">
              {project.title}
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-text-muted">
              {project.summary}
            </p>
            <div className="mt-8 flex flex-wrap gap-2">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded border border-border px-2.5 py-1 font-mono text-[11px] text-text-dim"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      </header>

      <div className="section-pad py-14 md:py-20">
        <div className="container-wide grid gap-14 lg:grid-cols-12">
          <div className="space-y-14 lg:col-span-8">
            <Section
              title="Overview"
              body={project.overview}
            />
            <Section title="Problem" body={project.problem} />
            <Section
              title="Business context"
              body={project.businessContext}
            />
            <Section title="My role" body={project.role} />

            <div>
              <h2 className="text-xl font-semibold text-text">Requirements</h2>
              <ul className="mt-4 space-y-2">
                {project.requirements.map((item) => (
                  <li
                    key={item}
                    className="flex gap-3 text-sm leading-relaxed text-text-muted"
                  >
                    <span className="mt-2 size-1 shrink-0 rounded-full bg-accent" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="text-xl font-semibold text-text">
                Architecture overview
              </h2>
              <ul className="mt-4 space-y-2">
                {project.architecture.map((item) => (
                  <li
                    key={item}
                    className="border-l border-border pl-4 text-sm leading-relaxed text-text-muted"
                  >
                    {item}
                  </li>
                ))}
              </ul>
              <div className="relative mt-6 aspect-[16/9] overflow-hidden rounded-md border border-border bg-bg-elevated">
                <div
                  className="absolute inset-0 opacity-25"
                  style={{
                    background: `radial-gradient(circle at 25% 30%, ${project.accent}, transparent 50%)`,
                  }}
                />
                <div className="absolute inset-0 grid-bg opacity-50" />
                <div className="absolute inset-0 flex flex-col items-start justify-end p-6">
                  <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-text-dim">
                    Placeholder diagram
                  </p>
                  <p className="mt-2 text-sm text-text-muted">
                    {project.diagramHint} — replace with real architecture
                    screenshot when available.
                  </p>
                </div>
              </div>
            </div>

            <div>
              <h2 className="text-xl font-semibold text-text">
                Technical decisions
              </h2>
              <div className="mt-4 space-y-4">
                {project.decisions.map((d) => (
                  <div
                    key={d.title}
                    className="rounded-md border border-border bg-bg-elevated/40 p-5"
                  >
                    <h3 className="font-medium text-text">{d.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-text-muted">
                      {d.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h2 className="text-xl font-semibold text-text">
                Implementation details
              </h2>
              <ul className="mt-4 space-y-2">
                {project.implementation.map((item) => (
                  <li
                    key={item}
                    className="flex gap-3 text-sm leading-relaxed text-text-muted"
                  >
                    <span className="font-mono text-accent">›</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="text-xl font-semibold text-text">
                Challenges and solutions
              </h2>
              <div className="mt-4 space-y-4">
                {project.challenges.map((c) => (
                  <div
                    key={c.challenge}
                    className="grid gap-3 border border-border p-5 sm:grid-cols-2"
                  >
                    <div>
                      <p className="mono-label mb-2">Challenge</p>
                      <p className="text-sm text-text-muted">{c.challenge}</p>
                    </div>
                    <div>
                      <p className="mono-label mb-2 text-accent">Solution</p>
                      <p className="text-sm text-text-muted">{c.solution}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h2 className="text-xl font-semibold text-text">Outcomes</h2>
              <p className="mt-2 text-xs text-text-dim">
                Limited to verified results from professional experience.
              </p>
              <ul className="mt-4 space-y-2">
                {project.outcomes.map((item) => (
                  <li
                    key={item}
                    className="text-sm leading-relaxed text-text-muted"
                  >
                    — {item}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="text-xl font-semibold text-text">
                Lessons learned
              </h2>
              <ul className="mt-4 space-y-3">
                {project.lessons.map((item) => (
                  <li
                    key={item}
                    className="border-l-2 border-accent/40 pl-4 text-sm leading-relaxed text-text-muted"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <aside className="lg:col-span-4">
            <div className="sticky top-24 space-y-6">
              <div className="rounded-md border border-border bg-bg-elevated/50 p-6">
                <p className="mono-label">Technology stack</p>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <li
                      key={tech}
                      className="rounded border border-border px-2.5 py-1 font-mono text-[11px] text-text-muted"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-md border border-border bg-bg-elevated/50 p-6">
                <p className="mono-label">Screenshots</p>
                <div className="relative mt-4 aspect-video overflow-hidden rounded border border-border bg-bg">
                  <div className="absolute inset-0 grid-bg opacity-40" />
                  <div className="absolute inset-0 flex items-center justify-center p-4 text-center">
                    <p className="text-xs text-text-dim">
                      Placeholder — add product screenshots when available
                    </p>
                  </div>
                </div>
              </div>
              <Button href="/contact" className="w-full">
                Discuss similar work
              </Button>
            </div>
          </aside>
        </div>
      </div>

      <div className="border-t border-border">
        <div className="section-pad py-10">
          <div className="container-wide flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="mono-label">Next case study</p>
              <Link
                href={`/projects/${next.slug}`}
                className="mt-2 inline-flex items-center gap-2 text-xl font-semibold text-text transition hover:text-accent"
              >
                {next.title}
                <ArrowUpRight className="size-5" />
              </Link>
            </div>
            <Button href="/projects" variant="outline">
              Back to projects
            </Button>
          </div>
        </div>
      </div>
    </article>
  );
}

function Section({ title, body }: { title: string; body: string }) {
  return (
    <div>
      <h2 className="text-xl font-semibold text-text">{title}</h2>
      <p className="mt-3 text-sm leading-relaxed text-text-muted sm:text-base">
        {body}
      </p>
    </div>
  );
}
