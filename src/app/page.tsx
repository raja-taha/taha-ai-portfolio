import dynamic from "next/dynamic";
import { Hero } from "@/components/home/Hero";
import { Identity } from "@/components/home/Identity";
import { SelectedProjects } from "@/components/home/SelectedProjects";
import { Capabilities } from "@/components/home/Capabilities";
import { Process } from "@/components/home/Process";
import { ExperiencePreview } from "@/components/home/ExperiencePreview";
import { Principles } from "@/components/home/Principles";
import { FinalCTA } from "@/components/home/FinalCTA";

const ArchitectureLab = dynamic(
  () =>
    import("@/components/home/ArchitectureLab").then((m) => m.ArchitectureLab),
  {
    loading: () => (
      <section className="border-b border-border py-20 md:py-28" aria-hidden>
        <div className="section-pad">
          <div className="container-wide">
            <div className="h-3 w-40 rounded bg-bg-soft" />
            <div className="mt-4 h-8 w-72 max-w-full rounded bg-bg-soft" />
            <div className="mt-10 h-[420px] rounded-md border border-border bg-bg-elevated/40" />
          </div>
        </div>
      </section>
    ),
  },
);

const BeyondCode = dynamic(
  () => import("@/components/home/BeyondCode").then((m) => m.BeyondCode),
);

export default function HomePage() {
  return (
    <>
      <Hero />
      <Identity />
      <SelectedProjects />
      <Capabilities />
      <Process />
      <ArchitectureLab />
      <ExperiencePreview />
      <Principles />
      <BeyondCode />
      <FinalCTA />
    </>
  );
}
