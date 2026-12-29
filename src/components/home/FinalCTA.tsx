import { Mail } from "lucide-react";
import { siteConfig } from "@/data/site";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { LinkedInIcon } from "@/components/ui/SocialIcons";

export function FinalCTA() {
  return (
    <section className="relative overflow-hidden border-b border-border py-24 md:py-32">
      <div className="pointer-events-none absolute inset-0 grid-bg opacity-50" />
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-64 w-[min(36rem,100vw)] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/[0.07] blur-3xl" />

      <div className="section-pad relative">
        <div className="container-narrow text-center">
          <Reveal>
            <p className="mono-label mb-6 text-accent">Next step</p>
            <h2 className="text-3xl font-semibold tracking-tight text-text sm:text-4xl md:text-5xl md:leading-[1.12]">
              Have a complex problem? Let&apos;s engineer the solution.
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-text-muted sm:text-lg">
              Whether it&apos;s an AI-powered product, a business automation
              system, or a scalable software platform, I&apos;m interested in
              building solutions that make a real difference.
            </p>
            <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
              <Button href="/contact" size="lg" magnetic>
                Start a Conversation
              </Button>
              <Button
                href={`mailto:${siteConfig.email}`}
                variant="outline"
                size="lg"
              >
                <Mail className="size-4" />
                Email Me
              </Button>
              <Button
                href={siteConfig.social.linkedin}
                variant="secondary"
                size="lg"
              >
                <LinkedInIcon />
                LinkedIn
              </Button>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
