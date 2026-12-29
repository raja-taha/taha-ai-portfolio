import type { Metadata } from "next";
import { ProjectFilters } from "@/components/projects/ProjectFilters";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getPublishedProjects } from "@/lib/cms/public";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Case studies in AI engineering, automation systems, and full-stack product delivery by Muhammad Taha.",
};

export default async function ProjectsPage() {
  const projects = await getPublishedProjects();

  return (
    <div className="border-b border-border py-16 md:py-24">
      <div className="section-pad">
        <div className="container-wide">
          <SectionHeading
            eyebrow="Projects"
            title="Engineering case studies"
            description="Documented work from legal AI and multi-channel automation to healthcare document intelligence. Filter by practice area."
          />
          <div className="mt-12">
            <ProjectFilters initialProjects={projects} />
          </div>
        </div>
      </div>
    </div>
  );
}
