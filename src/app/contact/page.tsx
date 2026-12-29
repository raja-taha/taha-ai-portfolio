import type { Metadata } from "next";
import { Mail, MapPin } from "lucide-react";
import { siteConfig } from "@/data/site";
import { ContactForm } from "@/components/contact/ContactForm";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ResumeMenu } from "@/components/layout/ResumeMenu";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/SocialIcons";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Start a conversation about AI products, automation systems, or full-stack engineering work.",
};

export default function ContactPage() {
  return (
    <div className="border-b border-border py-16 md:py-24">
      <div className="section-pad">
        <div className="container-wide grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow="Contact"
              title="Let's engineer the next system"
              description="Share context about the problem, timeline, and stack. I respond to serious inquiries about AI products, automation, and full-stack delivery."
            />

            <ul className="mt-10 space-y-4">
              <li>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="flex items-center gap-3 text-sm text-text-muted transition hover:text-text"
                >
                  <Mail className="size-4 text-accent" />
                  {siteConfig.email}
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.social.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-sm text-text-muted transition hover:text-text"
                >
                  <LinkedInIcon className="text-accent" />
                  LinkedIn
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.social.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-sm text-text-muted transition hover:text-text"
                >
                  <GitHubIcon className="text-accent" />
                  GitHub
                </a>
              </li>
              <li className="flex items-center gap-3 text-sm text-text-muted">
                <MapPin className="size-4 text-accent" />
                {siteConfig.locationLabel}
              </li>
            </ul>

            <div className="mt-8">
              <p className="mono-label mb-3">Resume</p>
              <ResumeMenu variant="cta" />
            </div>

            <div className="mt-10 rounded-md border border-border bg-bg-elevated/40 p-5">
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-text-dim">
                Availability
              </p>
              <p className="mt-2 text-sm text-text">
                {siteConfig.availability.detail}
              </p>
            </div>
          </div>

          <div className="rounded-md border border-border bg-bg-elevated/40 p-6 md:p-8 lg:col-span-7">
            <ContactForm />
          </div>
        </div>
      </div>
    </div>
  );
}
