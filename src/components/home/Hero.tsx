"use client";

import { motion, useReducedMotion } from "motion/react";
import { ArrowDownRight, MapPin } from "lucide-react";
import { siteConfig } from "@/data/site";
import { Button } from "@/components/ui/Button";
import { AvailabilityBadge } from "@/components/shared/AvailabilityBadge";
import { ResumeMenu } from "@/components/layout/ResumeMenu";
import { HeroVisual } from "@/components/home/HeroVisual";
import { fadeUp, stagger } from "@/lib/motion";

export function Hero() {
  const reduce = useReducedMotion();

  return (
    <section className="relative overflow-hidden border-b border-border">
      <div className="pointer-events-none absolute inset-0 grid-bg opacity-60" />
      <div className="pointer-events-none absolute -left-24 top-10 h-72 w-72 rounded-full bg-accent/[0.06] blur-3xl" />
      <div className="pointer-events-none absolute -right-16 bottom-0 h-80 w-80 rounded-full bg-cyan/[0.05] blur-3xl" />

      <div className="section-pad relative">
        <div className="container-wide grid items-center gap-12 py-16 lg:grid-cols-12 lg:gap-10 lg:py-24">
          <motion.div
            className="lg:col-span-6"
            initial={reduce ? false : "hidden"}
            animate="visible"
            variants={stagger}
          >
            <motion.p
              variants={fadeUp}
              className="mono-label mb-6 text-accent"
            >
              Software Engineering × AI × Automation
            </motion.p>

            <motion.h1
              variants={fadeUp}
              className="max-w-xl text-[2rem] font-semibold leading-[1.18] tracking-tight text-text sm:text-5xl sm:leading-[1.12] lg:text-[3.35rem] lg:leading-[1.1]"
            >
              I build intelligent systems that turn complex problems into{" "}
              <span className="accent-underline">working products</span>.
            </motion.h1>

            <motion.p
              variants={fadeUp}
              className="mt-6 max-w-xl text-base leading-relaxed text-text-muted sm:text-lg"
            >
              {siteConfig.description}
            </motion.p>

            <motion.div
              variants={fadeUp}
              className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center"
            >
              <div className="flex flex-wrap items-center gap-3">
                <Button href="/projects" size="lg" magnetic>
                  Explore My Work
                  <ArrowDownRight className="size-4" />
                </Button>
                <Button href="/contact" variant="outline" size="lg" magnetic>
                  Let&apos;s Talk
                </Button>
              </div>
              <ResumeMenu variant="cta" />
            </motion.div>

            <motion.div
              variants={fadeUp}
              className="mt-8 flex flex-wrap items-center gap-4 text-sm text-text-muted"
            >
              <AvailabilityBadge />
              <span className="inline-flex items-center gap-2">
                <MapPin className="size-3.5 text-accent" aria-hidden />
                {siteConfig.locationLabel}
              </span>
            </motion.div>
          </motion.div>

          <motion.div
            className="lg:col-span-6"
            initial={reduce ? false : { opacity: 0, y: 28, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          >
            <HeroVisual />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
