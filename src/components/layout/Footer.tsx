import Link from "next/link";
import { siteConfig } from "@/data/site";
import { projects } from "@/data/projects";
import { ResumeMenu } from "@/components/layout/ResumeMenu";

export function Footer() {
  // Fixed year avoids SSR/client Date edge-case hydration mismatches.
  const year = 2027;

  return (
    <footer className="border-t border-border bg-bg-elevated">
      <div className="section-pad py-16 md:py-20">
        <div className="container-wide grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-accent">
              {siteConfig.name}
            </p>
            <p className="mt-4 max-w-md text-2xl font-semibold tracking-tight text-text">
              {siteConfig.title}
            </p>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-text-muted">
              {siteConfig.tagline}
            </p>
            <div className="relative z-20 mt-6 overflow-visible">
              <ResumeMenu variant="cta" />
            </div>
          </div>

          <div className="grid gap-10 sm:grid-cols-3 md:col-span-7">
            <div>
              <p className="mono-label mb-4">Navigate</p>
              <ul className="space-y-2">
                {siteConfig.nav.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-sm text-text-muted transition hover:text-text"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="mono-label mb-4">Projects</p>
              <ul className="space-y-2">
                {projects.map((p) => (
                  <li key={p.slug}>
                    <Link
                      href={`/projects/${p.slug}`}
                      className="text-sm text-text-muted transition hover:text-text"
                    >
                      {p.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="mono-label mb-4">Connect</p>
              <ul className="space-y-2 text-sm">
                <li>
                  <a
                    href={`mailto:${siteConfig.email}`}
                    className="text-text-muted transition hover:text-text"
                  >
                    Email
                  </a>
                </li>
                <li>
                  <a
                    href={siteConfig.social.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-text-muted transition hover:text-text"
                  >
                    LinkedIn
                  </a>
                </li>
                <li>
                  <a
                    href={siteConfig.social.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-text-muted transition hover:text-text"
                  >
                    GitHub
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="container-wide mt-14 flex flex-col gap-3 border-t border-border pt-6 text-xs text-text-dim sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {siteConfig.name}. Built with care for real engineering
            work.
          </p>
          <p className="font-mono">{siteConfig.locationLabel}</p>
        </div>
      </div>
    </footer>
  );
}
