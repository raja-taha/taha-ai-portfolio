import type { LucideIcon } from "lucide-react";
import {
  LayoutDashboard,
  Home,
  UserRound,
  FolderKanban,
  Briefcase,
  Cpu,
  Layers,
  FileText,
  GraduationCap,
  BadgeCheck,
  MessageSquareQuote,
  Newspaper,
  Images,
  Mail,
  Search,
  Settings,
} from "lucide-react";

export type AdminNavItem = {
  label: string;
  href: string;
  icon: LucideIcon;
};

export const adminNav: AdminNavItem[] = [
  { label: "Overview", href: "/admin", icon: LayoutDashboard },
  { label: "Homepage", href: "/admin/homepage", icon: Home },
  { label: "About Me", href: "/admin/about", icon: UserRound },
  { label: "Projects", href: "/admin/projects", icon: FolderKanban },
  { label: "Experiences", href: "/admin/experiences", icon: Briefcase },
  { label: "Skills", href: "/admin/skills", icon: Cpu },
  { label: "Capabilities", href: "/admin/capabilities", icon: Layers },
  { label: "Resumes", href: "/admin/resumes", icon: FileText },
  { label: "Education", href: "/admin/education", icon: GraduationCap },
  { label: "Certifications", href: "/admin/certifications", icon: BadgeCheck },
  { label: "Testimonials", href: "/admin/testimonials", icon: MessageSquareQuote },
  { label: "Blog", href: "/admin/blog", icon: Newspaper },
  { label: "Media Library", href: "/admin/media", icon: Images },
  { label: "Inquiries", href: "/admin/inquiries", icon: Mail },
  { label: "SEO", href: "/admin/seo", icon: Search },
  { label: "Site Settings", href: "/admin/settings", icon: Settings },
];
