import { Hero } from "@/components/home/Hero";
import { Identity } from "@/components/home/Identity";
import { SelectedProjects } from "@/components/home/SelectedProjects";
import { Capabilities } from "@/components/home/Capabilities";
import { Process } from "@/components/home/Process";
import { ArchitectureLab } from "@/components/home/ArchitectureLab";
import { ExperiencePreview } from "@/components/home/ExperiencePreview";
import { Principles } from "@/components/home/Principles";
import { BeyondCode } from "@/components/home/BeyondCode";
import { FinalCTA } from "@/components/home/FinalCTA";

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
