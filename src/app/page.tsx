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
      <section className="border-b border-border py-20 md:py-28">
        <div className="section-pad">
          <div className="container-wide h-80 animate-pulse rounded-md bg-bg-soft/60" />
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
