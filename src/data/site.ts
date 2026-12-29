export const siteConfig = {
  name: "Muhammad Taha",
  shortName: "Taha",
  title: "Forward Deployed Engineer",
  subtitle: "AI & Automation Engineer · Software Engineer",
  tagline:
    "I design, engineer, and deploy intelligent software systems that solve real business problems — combining full-stack development, AI engineering, automation, and system integration.",
  headline:
    "I build intelligent systems that turn complex problems into working products.",
  description:
    "From AI-powered applications and autonomous workflows to scalable full-stack platforms, I engineer solutions that connect technology with real business outcomes.",
  email: "rajataha062@gmail.com",
  phone: "+92-348-0105269",
  location: "Rawalpindi, Pakistan",
  locationLabel: "Pakistan | Working Worldwide",
  availability: {
    status: "available" as "available" | "limited" | "unavailable",
    label: "Open to opportunities",
    detail: "Available for full-time roles and select engineering engagements.",
  },
  social: {
    linkedin: "https://www.linkedin.com/in/muhammad-taha",
    github: "https://github.com/muhammad-taha",
  },
  resumes: [
    {
      id: "fde",
      label: "Forward Deployed Engineer",
      href: "/resumes/Muhammad_Taha_Forward_Deployed_Engineer_Resume.pdf",
      primary: true,
    },
    {
      id: "ai",
      label: "AI & Automation Engineer",
      href: "/resumes/Muhammad_Taha_AI_And_Automation_Engineer_Resume.pdf",
      primary: false,
    },
    {
      id: "swe",
      label: "Software Engineer",
      href: "/resumes/Muhammad_Taha_Software_Engineer_Resume.pdf",
      primary: false,
    },
  ],
  nav: [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Projects", href: "/projects" },
    { label: "Engineering", href: "/engineering" },
    { label: "Experience", href: "/experience" },
    { label: "Contact", href: "/contact" },
  ],
  url: "https://muhammadtaha.dev",
} as const;

export type AvailabilityStatus = typeof siteConfig.availability.status;
