import { createClient } from "@/lib/supabase/server";
import { getSupabaseEnv } from "@/lib/supabase/env";
import { projects as staticProjects } from "@/data/projects";
import { experience as staticExperience, education as staticEducation, certifications as staticCerts } from "@/data/experience";
import { capabilityGroups, identityPillars, principles } from "@/data/capabilities";
import { siteConfig } from "@/data/site";

export async function cmsEnabled() {
  return getSupabaseEnv().configured;
}

export async function getPublishedProjects() {
  if (!(await cmsEnabled())) return staticProjects;
  try {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from("projects")
      .select("*")
      .eq("status", "published")
      .order("display_order", { ascending: true })
      .order("updated_at", { ascending: false });
    if (error || !data?.length) return staticProjects;
    return data.map(mapProject);
  } catch {
    return staticProjects;
  }
}

export async function getPublishedProjectBySlug(slug: string) {
  if (!(await cmsEnabled())) {
    return staticProjects.find((p) => p.slug === slug) ?? null;
  }
  try {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from("projects")
      .select("*, project_images(*), project_features(*), project_case_study_sections(*)")
      .eq("slug", slug)
      .eq("status", "published")
      .maybeSingle();
    if (error || !data) {
      return staticProjects.find((p) => p.slug === slug) ?? null;
    }
    return mapProject(data);
  } catch {
    return staticProjects.find((p) => p.slug === slug) ?? null;
  }
}

export async function getPublishedExperiences() {
  if (!(await cmsEnabled())) return staticExperience;
  try {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from("experiences")
      .select("*")
      .eq("status", "published")
      .order("display_order", { ascending: true })
      .order("start_date", { ascending: false });
    if (error || !data?.length) return staticExperience;
    return data.map((item) => ({
      id: item.id as string,
      role: item.role as string,
      organization: item.organization as string,
      location: (item.location as string) ?? "",
      start: formatDate(item.start_date),
      end: item.is_current ? "Present" : formatDate(item.end_date),
      current: Boolean(item.is_current),
      summary: (item.summary as string) ?? "",
      responsibilities: (item.responsibilities as string[]) ?? [],
      technologies: (item.technologies as string[]) ?? [],
      contributions: (item.contributions as string[]) ?? [],
    }));
  } catch {
    return staticExperience;
  }
}

export async function getProfile() {
  if (!(await cmsEnabled())) {
    return {
      full_name: siteConfig.name,
      professional_headline: siteConfig.title,
      short_bio: siteConfig.tagline,
      long_bio: siteConfig.description,
      location: siteConfig.location,
      email: siteConfig.email,
      linkedin_url: siteConfig.social.linkedin,
      github_url: siteConfig.social.github,
      availability_status: siteConfig.availability.status,
      availability_label: siteConfig.availability.label,
      availability_detail: siteConfig.availability.detail,
    };
  }
  try {
    const supabase = await createClient();
    const { data } = await supabase.from("profiles").select("*").limit(1).maybeSingle();
    return data ?? null;
  } catch {
    return null;
  }
}

export async function getPublicResumes() {
  if (!(await cmsEnabled())) return siteConfig.resumes;
  try {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from("resumes")
      .select("*")
      .eq("public_download", true)
      .order("display_order", { ascending: true });
    if (error || !data?.length) return siteConfig.resumes;
    return data.map((r) => ({
      id: r.id as string,
      label: r.title as string,
      href: r.public_url as string,
      primary: Boolean(r.is_active),
    }));
  } catch {
    return siteConfig.resumes;
  }
}

export async function getHomepageSections() {
  if (!(await cmsEnabled())) return null;
  try {
    const supabase = await createClient();
    const { data } = await supabase
      .from("homepage_sections")
      .select("*")
      .eq("enabled", true)
      .order("display_order", { ascending: true });
    return data ?? [];
  } catch {
    return null;
  }
}

export async function getPublishedCapabilities() {
  if (!(await cmsEnabled())) return identityPillars;
  try {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from("capabilities")
      .select("*")
      .eq("published", true)
      .order("display_order", { ascending: true });
    if (error || !data?.length) return identityPillars;
    return data.map((c, i) => ({
      id: c.slug as string,
      label: String(i + 1).padStart(2, "0"),
      title: c.title as string,
      description: (c.short_description as string) ?? "",
      focus: (c.focus_items as string[]) ?? [],
    }));
  } catch {
    return identityPillars;
  }
}

export async function getSkillsGrouped() {
  if (!(await cmsEnabled())) return capabilityGroups;
  try {
    const supabase = await createClient();
    const { data: cats } = await supabase
      .from("skill_categories")
      .select("*, skills(*)")
      .order("display_order", { ascending: true });
    if (!cats?.length) return capabilityGroups;
    return cats.map((cat) => ({
      id: cat.slug as string,
      title: cat.name as string,
      description: (cat.description as string) ?? "",
      items: ((cat.skills as Array<Record<string, unknown>>) ?? [])
        .filter((s) => s.published !== false)
        .sort(
          (a, b) =>
            Number(a.display_order ?? 0) - Number(b.display_order ?? 0),
        )
        .map((s) => ({
          label: s.name as string,
          detail: (s.description as string) ?? "",
        })),
    }));
  } catch {
    return capabilityGroups;
  }
}

export async function getPrinciples() {
  if (!(await cmsEnabled())) return principles;
  try {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from("engineering_principles")
      .select("*")
      .eq("published", true)
      .order("display_order", { ascending: true });
    if (error || !data?.length) return principles;
    return data.map((p) => ({
      title: p.title as string,
      description: p.description as string,
    }));
  } catch {
    return principles;
  }
}

export async function getEducationData() {
  if (!(await cmsEnabled())) {
    return { education: staticEducation, certifications: staticCerts };
  }
  try {
    const supabase = await createClient();
    const [{ data: edu }, { data: certs }] = await Promise.all([
      supabase.from("education").select("*").order("display_order"),
      supabase.from("certifications").select("*").order("display_order"),
    ]);
    return {
      education: edu?.length
        ? {
            degree: edu[0].degree,
            institution: edu[0].institution,
            start: formatDate(edu[0].start_date),
            end: formatDate(edu[0].end_date),
            highlights: (edu[0].highlights as string[]) ?? [],
            coursework: (edu[0].coursework as string[]) ?? [],
          }
        : staticEducation,
      certifications: certs?.length
        ? certs.map((c) => ({
            name: c.name as string,
            issuer: c.issuing_organization as string,
            period: [formatDate(c.issue_date), formatDate(c.expiry_date)]
              .filter(Boolean)
              .join(" – "),
          }))
        : staticCerts,
    };
  } catch {
    return { education: staticEducation, certifications: staticCerts };
  }
}

function formatDate(value: unknown) {
  if (!value || typeof value !== "string") return "";
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return value;
  return d.toLocaleDateString("en-US", { month: "short", year: "numeric" });
}

function mapProject(row: Record<string, unknown>) {
  const challenges = (row.challenges as Array<{ challenge?: string; solution?: string }>) ?? [];
  const decisions = (row.decisions as Array<{ title?: string; detail?: string }>) ?? [];
  return {
    slug: row.slug as string,
    number: String(row.display_order ?? 1).padStart(2, "0"),
    title: row.title as string,
    category: (row.category as "ai" | "automation" | "fullstack" | "infrastructure") ?? "fullstack",
    categoryLabel: (row.project_type as string) || (row.category as string) || "Project",
    summary: (row.short_description as string) ?? "",
    overview: (row.overview as string) ?? (row.full_description as string) ?? "",
    problem: (row.problem_statement as string) ?? "",
    businessContext: (row.business_context as string) ?? "",
    role: (row.role as string) ?? "",
    requirements: Array.isArray(row.objectives)
      ? (row.objectives as string[])
      : typeof row.objectives === "string" && row.objectives
        ? [row.objectives]
        : [],
    architecture: (row.architecture as string[]) ?? [],
    decisions: decisions.map((d) => ({
      title: d.title ?? "",
      detail: d.detail ?? "",
    })),
    implementation: (row.implementation_details as string[]) ?? [],
    challenges: challenges.map((c) => ({
      challenge: c.challenge ?? "",
      solution: c.solution ?? "",
    })),
    stack: (row.tech_stack as string[]) ?? [],
    outcomes: (row.results as string[]) ?? [],
    lessons: (row.lessons_learned as string[]) ?? [],
    featured: Boolean(row.featured),
    accent: (row.accent_color as string) ?? "#4d7c0f",
    diagramHint: (row.diagram_hint as string) ?? "",
    thumbnailUrl: (row.thumbnail_url as string) || undefined,
  };
}
