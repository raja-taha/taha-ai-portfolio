import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { getPublishedProjects } from "@/lib/cms/public";

export async function SelectedProjects() {
  const all = await getPublishedProjects();
  const projects = all.filter((p) => p.featured).slice(0, 6);
  const list = projects.length ? projects : all.slice(0, 3);

  return (
    <section className="border-b border-border py-20 md:py-28">
      <div className="section-pad">
        <div className="container-wide">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <Reveal>
              <SectionHeading
                eyebrow="Selected Projects"
                title="Case studies in applied engineering"
                description="Real systems spanning legal AI, multi-channel automation, and healthcare document intelligence — documented with architecture and decisions, not marketing fluff."
              />
            </Reveal>
            <Reveal delay={0.1}>
              <Button href="/projects" variant="outline">
                View all projects
              </Button>
            </Reveal>
          </div>

          <RevealGroup className="mt-14 space-y-4">
            {list.map((project) => (
              <RevealItem key={project.slug}>
                <Link
                  href={`/projects/${project.slug}`}
                  className="group grid gap-6 border border-border bg-bg-elevated/30 p-6 transition hover:border-border-strong hover:bg-bg-soft/50 md:grid-cols-12 md:p-8"
                >
                  <div className="md:col-span-2">
                    <p className="font-mono text-xs text-text-dim">
                      Project {project.number}
                    </p>
                    <p
                      className="mt-3 font-mono text-[11px] uppercase tracking-[0.14em]"
                      style={{ color: project.accent }}
                    >
                      {project.categoryLabel}
                    </p>
                  </div>

                  <div className="md:col-span-6">
                    <div className="flex items-start justify-between gap-4">
                      <h3 className="text-2xl font-semibold tracking-tight text-text transition group-hover:text-accent">
                        {project.title}
                      </h3>
                      <ArrowUpRight className="mt-1 size-5 shrink-0 text-text-dim transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent" />
                    </div>
                    <p className="mt-3 max-w-xl text-sm leading-relaxed text-text-muted">
                      {project.summary}
                    </p>
                  </div>

                  <div className="flex flex-col justify-between gap-4 md:col-span-4 md:items-end md:text-right">
                    <div className="relative aspect-[16/10] w-full overflow-hidden rounded border border-border bg-bg md:max-w-[280px]">
                      <div
                        className="absolute inset-0 opacity-30"
                        style={{
                          background: `radial-gradient(circle at 30% 30%, ${project.accent}, transparent 55%)`,
                        }}
                      />
                      <div className="absolute inset-0 grid-bg opacity-50" />
                      <div className="absolute inset-0 flex flex-col justify-end p-3">
                        <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-text-dim">
                          Placeholder visual
                        </p>
                        <p className="mt-1 text-xs text-text-muted">
                          {project.diagramHint}
                        </p>
                      </div>
                    </div>
                    <ul className="flex flex-wrap gap-2 md:justify-end">
                      {project.stack.slice(0, 4).map((tech) => (
                        <li
                          key={tech}
                          className="rounded border border-border px-2 py-1 font-mono text-[10px] text-text-dim"
                        >
                          {tech}
                        </li>
                      ))}
                    </ul>
                  </div>
                </Link>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </div>
    </section>
  );
}
