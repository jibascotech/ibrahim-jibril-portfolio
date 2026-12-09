import type { Metadata } from "next";

export type ProjectStatus =
  | "completed"
  | "deployed"
  | "ongoing"
  | "planned"
  | "reference";

export interface ProjectEntry {
  slug: string;
  title: string;
  category: string;
  status: ProjectStatus;
  statusNote: string;
  isReference: boolean;
  ownershipNote: string;
  summary: string;
  overview: string;
  caseStudyLocation?: string;
  conceptsAndStack: string[];
  stackLabel: "Technologies & Concepts" | "Domain Focus & Capabilities";
  externalUrl?: string;
  externalUrlLabel?: string;
  githubUrl?: string;
  accentFrom: string;
  accentTo: string;
  highlights: {
    label: string;
    value: string;
    isPlaceholder?: boolean;
  }[];
}

export interface SkillGroup {
  id: string;
  title: string;
  description: string;
  items: {
    name: string;
    note?: string;
    isPlaceholder?: boolean;
  }[];
}

export interface ExperienceItem {
  id: string;
  type: "focus" | "placeholder";
  period: string;
  role: string;
  organization: string;
  description: string;
  tags: string[];
  isPlaceholder?: boolean;
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  deliverables: string[];
  iconName: "brain" | "code" | "layers" | "sparkles";
}

export const DEVELOPER_PROFILE = {
  displayName: "ibrahim-jibril",
  brand: "ibrahim-jibril",
  title: "AI/ML Engineer & Full-Stack Developer",
  tagline:
    "Engineering intelligent software systems and full-stack web applications with a focus on financial inclusion, sustainability, healthcare operations, digital media, and modern commerce.",
  githubUrl: "https://github.com/jibascotech",
  githubHandle: "github.com/jibascotech",
  cvPath: null as string | null,
  cvExpectedPublicPath: "/cv/ibrahim-jibril-cv.pdf",
  contact: {
    emailPlaceholder: "[Email address placeholder — add verified email]",
    locationPlaceholder: "[Location placeholder — add city/country]",
    availabilityNote: "Open to AI/ML engineering & full-stack collaborations",
    linkedinPlaceholder: "[LinkedIn profile URL placeholder]",
    xPlaceholder: "[X / Twitter handle placeholder]",
  },
} as const;

export const PROJECT_STATUS_META: Record<
  ProjectStatus,
  {
    label: string;
    description: string;
    badgeClass: string;
    dotClass: string;
  }
> = {
  completed: {
    label: "Completed",
    description: "Build finished and verified.",
    badgeClass:
      "border-emerald-500/30 bg-emerald-500/10 text-emerald-300",
    dotClass: "bg-emerald-400",
  },
  deployed: {
    label: "Deployed",
    description: "Live in production with a verified public URL.",
    badgeClass:
      "border-sky-500/30 bg-sky-500/10 text-sky-300",
    dotClass: "bg-sky-400",
  },
  ongoing: {
    label: "Ongoing",
    description: "Active concept or build currently in progress.",
    badgeClass:
      "border-violet-500/30 bg-violet-500/10 text-violet-300",
    dotClass: "bg-violet-400",
  },
  planned: {
    label: "Planned",
    description: "Scoped development project awaiting build completion.",
    badgeClass:
      "border-amber-500/30 bg-amber-500/10 text-amber-300",
    dotClass: "bg-amber-400",
  },
  reference: {
    label: "Reference",
    description:
      "External reference project showcased for inspiration; no ownership or contribution claimed.",
    badgeClass:
      "border-blue-500/30 bg-blue-500/10 text-blue-300",
    dotClass: "bg-blue-400",
  },
};

export const PROJECTS: ProjectEntry[] = [
  {
    slug: "green-credit-ai",
    title: "GreenCredit AI",
    category: "AI / FinTech & Sustainability",
    status: "ongoing",
    statusNote:
      "Categorized as Ongoing. Verified deployment URL, repository link, and outcome metrics are pending.",
    isReference: false,
    ownershipNote: "Portfolio project entry by ibrahim-jibril (status & links pending verification).",
    summary:
      "AI-powered financial inclusion and sustainable business assessment platform.",
    overview:
      "GreenCredit AI is focused on leveraging artificial intelligence to support financial inclusion and evaluate sustainable business practices. It aims to bridge assessment workflows for sustainability-oriented enterprises and credit access.",
    conceptsAndStack: [
      "AI-Powered Assessment",
      "Financial Inclusion",
      "Sustainable Business Evaluation",
    ],
    stackLabel: "Domain Focus & Capabilities",
    githubUrl: DEVELOPER_PROFILE.githubUrl,
    accentFrom: "from-violet-500/25",
    accentTo: "to-emerald-500/20",
    highlights: [
      { label: "Domain", value: "Financial Inclusion & Sustainability" },
      { label: "Status", value: "Ongoing (Verification pending)" },
      {
        label: "Tech Stack",
        value: "[Placeholder — Add verified stack & architecture]",
        isPlaceholder: true,
      },
      {
        label: "Live Deployment",
        value: "[Placeholder — Add verified deployment URL when live]",
        isPlaceholder: true,
      },
    ],
  },
  {
    slug: "ecovision-ai",
    title: "EcoVision AI",
    category: "AI / Environmental Management",
    status: "ongoing",
    statusNote:
      "Categorized as Ongoing with a defined case-study location in Palladan, Zaria, Kaduna State, Nigeria. Verified metrics and deployment URL are pending.",
    isReference: false,
    ownershipNote: "Portfolio project entry by ibrahim-jibril (status & links pending verification).",
    summary:
      "AI-powered waste classification, recycling and environmental management platform.",
    overview:
      "EcoVision AI addresses waste classification, recycling coordination, and environmental management through AI-assisted workflows. Its case-study context is anchored in Palladan, Zaria, Kaduna State, Nigeria.",
    caseStudyLocation: "Palladan, Zaria, Kaduna State, Nigeria",
    conceptsAndStack: [
      "AI Waste Classification",
      "Recycling Coordination",
      "Environmental Management",
      "Palladan, Zaria Case Study",
    ],
    stackLabel: "Domain Focus & Capabilities",
    githubUrl: DEVELOPER_PROFILE.githubUrl,
    accentFrom: "from-blue-500/25",
    accentTo: "to-teal-500/20",
    highlights: [
      {
        label: "Case-Study Location",
        value: "Palladan, Zaria, Kaduna State, Nigeria",
      },
      { label: "Status", value: "Ongoing (Case-study build)" },
      {
        label: "Tech Stack",
        value: "[Placeholder — Add verified AI model & app stack]",
        isPlaceholder: true,
      },
      {
        label: "Measured Outcomes",
        value: "[Placeholder — Add verified field metrics once available]",
        isPlaceholder: true,
      },
    ],
  },
  {
    slug: "wma-tv-she-speaks-power",
    title: "WMA TV / She Speaks Power",
    category: "Digital Media & Empowerment",
    status: "ongoing",
    statusNote:
      "Categorized as Ongoing. Verified deployment URL, repository link, and technical stack details are pending.",
    isReference: false,
    ownershipNote: "Portfolio project entry by ibrahim-jibril (status & links pending verification).",
    summary:
      "Women's digital media, storytelling and empowerment platform.",
    overview:
      "WMA TV / She Speaks Power is centered on amplifying women's voices through digital media publishing, structured storytelling, and community empowerment experiences.",
    conceptsAndStack: [
      "Digital Media Publishing",
      "Storytelling Experience",
      "Women's Empowerment",
    ],
    stackLabel: "Domain Focus & Capabilities",
    githubUrl: DEVELOPER_PROFILE.githubUrl,
    accentFrom: "from-purple-500/25",
    accentTo: "to-pink-500/20",
    highlights: [
      { label: "Domain", value: "Digital Media & Storytelling" },
      { label: "Status", value: "Ongoing (Verification pending)" },
      {
        label: "Tech Stack",
        value: "[Placeholder — Add verified media & web stack]",
        isPlaceholder: true,
      },
      {
        label: "Live Deployment",
        value: "[Placeholder — Add verified platform URL]",
        isPlaceholder: true,
      },
    ],
  },
  {
    slug: "m-care-mcpms",
    title: "M-Care MCPMS",
    category: "Healthcare Operations & Software",
    status: "ongoing",
    statusNote:
      "Categorized as Ongoing. Verified deployment URL, repository link, and technical stack details are pending.",
    isReference: false,
    ownershipNote: "Portfolio project entry by ibrahim-jibril (status & links pending verification).",
    summary:
      "Modern pharmacy management system with inventory and sales management.",
    overview:
      "M-Care MCPMS is designed to modernize day-to-day pharmacy workflows by uniting inventory tracking and point-of-sale management inside a clean, dependable operational system.",
    conceptsAndStack: [
      "Pharmacy Operations",
      "Inventory Management",
      "Sales Management",
    ],
    stackLabel: "Domain Focus & Capabilities",
    githubUrl: DEVELOPER_PROFILE.githubUrl,
    accentFrom: "from-indigo-500/25",
    accentTo: "to-cyan-500/20",
    highlights: [
      { label: "Domain", value: "Pharmacy & Healthcare Operations" },
      { label: "Status", value: "Ongoing (Verification pending)" },
      {
        label: "Tech Stack",
        value: "[Placeholder — Add verified backend & frontend stack]",
        isPlaceholder: true,
      },
      {
        label: "Live Deployment",
        value: "[Placeholder — Add verified deployment or demo link]",
        isPlaceholder: true,
      },
    ],
  },
  {
    slug: "public-marketplace",
    title: "Public Marketplace",
    category: "E-Commerce & Marketplace",
    status: "planned",
    statusNote:
      "Categorized as Planned. Repository, technical stack, and deployment URL will be added once verified.",
    isReference: false,
    ownershipNote: "Portfolio project entry by ibrahim-jibril (status & links pending verification).",
    summary: "E-commerce and marketplace development project.",
    overview:
      "Public Marketplace explores scalable e-commerce and multi-seller marketplace experiences, focusing on clean product discovery and streamlined digital commerce flows.",
    conceptsAndStack: ["E-Commerce", "Marketplace Architecture"],
    stackLabel: "Domain Focus & Capabilities",
    githubUrl: DEVELOPER_PROFILE.githubUrl,
    accentFrom: "from-blue-500/25",
    accentTo: "to-violet-500/20",
    highlights: [
      { label: "Domain", value: "E-Commerce & Digital Marketplace" },
      { label: "Status", value: "Planned (Scope & build pending)" },
      {
        label: "Tech Stack",
        value: "[Placeholder — Add verified stack upon implementation]",
        isPlaceholder: true,
      },
      {
        label: "Repository",
        value: "[Placeholder — Add repository link once published]",
        isPlaceholder: true,
      },
    ],
  },
  {
    slug: "samaru-waste",
    title: "Samaru Waste",
    category: "Software Development & Sustainability",
    status: "reference",
    statusNote:
      "External Reference Project. Ownership and development contributions are NOT claimed by ibrahim-jibril.",
    isReference: true,
    ownershipNote:
      "External Reference Project — Listed strictly as a reference case study from the inspiration portfolio. No ownership or development contribution is claimed by ibrahim-jibril.",
    summary:
      "A digital waste management and recycling platform designed to encourage responsible waste disposal and community participation.",
    overview:
      "Samaru Waste is included as an external sustainability and software development reference project. It models how digital waste management and recycling platforms can combine web interfaces with USSD and Cardano concepts to encourage responsible waste disposal and community participation.",
    conceptsAndStack: [
      "TypeScript",
      "React",
      "Next.js",
      "USSD Concepts",
      "Cardano Concepts",
    ],
    stackLabel: "Technologies & Concepts",
    externalUrl:
      "https://ismail-ahmad-portfolio-rho.vercel.app/projects/samaru-waste",
    externalUrlLabel: "View External Reference",
    accentFrom: "from-sky-500/25",
    accentTo: "to-indigo-500/20",
    highlights: [
      { label: "Classification", value: "External Reference Project" },
      {
        label: "Attribution",
        value: "No ownership or contribution claimed by ibrahim-jibril",
      },
      {
        label: "Referenced Stack / Concepts",
        value: "TypeScript, React, Next.js, USSD Concepts, Cardano Concepts",
      },
      {
        label: "Reference Source",
        value: "ismail-ahmad-portfolio-rho.vercel.app",
      },
    ],
  },
  {
    slug: "trustcart",
    title: "TrustCart",
    category: "E-Commerce & FinTech",
    status: "reference",
    statusNote:
      "External Reference Project. Ownership and development contributions are NOT claimed by ibrahim-jibril.",
    isReference: true,
    ownershipNote:
      "External Reference Project — Listed strictly as an external e-commerce and FinTech reference. No ownership or development contribution is claimed by ibrahim-jibril.",
    summary:
      "E-commerce and FinTech platform included as an external reference.",
    overview:
      "TrustCart is included as an external reference project in the E-Commerce and FinTech domain, highlighted for interface and product-flow inspiration.",
    conceptsAndStack: ["E-Commerce", "FinTech", "External Reference"],
    stackLabel: "Domain Focus & Capabilities",
    externalUrl: "https://truscart.vercel.app/",
    externalUrlLabel: "Visit Reference Site",
    accentFrom: "from-violet-500/25",
    accentTo: "to-blue-500/20",
    highlights: [
      { label: "Classification", value: "External Reference Project" },
      {
        label: "Attribution",
        value: "No ownership or contribution claimed by ibrahim-jibril",
      },
      { label: "Domain", value: "E-Commerce & FinTech" },
      { label: "Reference URL", value: "truscart.vercel.app" },
    ],
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: "ai-ml",
    title: "AI & Machine Learning Engineering",
    description:
      "Applied AI system design for real-world assessment, classification, and decision-support domains.",
    items: [
      {
        name: "AI-Powered Classification & Assessment Systems",
        note: "Applied in EcoVision AI & GreenCredit AI concepts",
      },
      {
        name: "Applied ML Workflow Architecture",
        note: "Problem framing, evaluation criteria & integration",
      },
      {
        name: "Verified ML Frameworks & Libraries",
        note: "[Placeholder — add specific verified frameworks]",
        isPlaceholder: true,
      },
    ],
  },
  {
    id: "fullstack",
    title: "Full-Stack Web Engineering",
    description:
      "Modern, type-safe web application development using the verified Next.js App Router stack.",
    items: [
      { name: "Next.js (App Router)", note: "Server & Client Components" },
      { name: "React & TypeScript", note: "Strict type-safe UI systems" },
      { name: "Tailwind CSS", note: "Responsive dark-mode design systems" },
      { name: "Framer Motion & Lucide React", note: "Accessible motion & iconography" },
    ],
  },
  {
    id: "domains",
    title: "Product & Domain Systems",
    description:
      "Domain-focused software architecture across high-impact sectors.",
    items: [
      {
        name: "FinTech & Financial Inclusion Platforms",
        note: "Sustainable business assessment concepts",
      },
      {
        name: "Environmental & Waste Management Systems",
        note: "Including Palladan, Zaria case-study context",
      },
      {
        name: "Healthcare Inventory & Sales Workflows",
        note: "Pharmacy management (M-Care MCPMS)",
      },
      {
        name: "Digital Media & E-Commerce Platforms",
        note: "Storytelling media & marketplace architecture",
      },
    ],
  },
];

export const EXPERIENCE_ITEMS: ExperienceItem[] = [
  {
    id: "current-practice",
    type: "focus",
    period: "Active Focus",
    role: "AI/ML Engineer & Full-Stack Developer",
    organization: "ibrahim-jibril (Independent / Portfolio Practice)",
    description:
      "Designing and building AI-assisted and full-stack software initiatives spanning financial inclusion (GreenCredit AI), environmental management (EcoVision AI — Palladan, Zaria case study), women's digital media (WMA TV / She Speaks Power), pharmacy operations (M-Care MCPMS), and marketplace development (Public Marketplace).",
    tags: ["AI/ML Engineering", "Full-Stack Web", "Next.js", "TypeScript"],
  },
  {
    id: "employment-placeholder",
    type: "placeholder",
    period: "Dates Pending",
    role: "[Employment History Placeholder]",
    organization: "[Add verified company, organization, or team name]",
    description:
      "Reserved section for verified professional roles, responsibilities, and measurable outcomes. Kept as a placeholder to avoid fabricating unverified employment history.",
    tags: ["Placeholder", "Pending Verification"],
    isPlaceholder: true,
  },
  {
    id: "certifications-placeholder",
    type: "placeholder",
    period: "Credentials Pending",
    role: "[Education, Certifications & Achievements Placeholder]",
    organization: "[Add verified degrees, certifications, or awards]",
    description:
      "Reserved section for verified academic background, technical certifications, hackathons, or published milestones once documentation is provided.",
    tags: ["Placeholder", "Credentials"],
    isPlaceholder: true,
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: "ai-ml-systems",
    title: "AI & ML Application Engineering",
    description:
      "Designing practical AI-driven workflows such as classification, assessment, and decision-support tools integrated into usable web products.",
    deliverables: [
      "Problem scoping & AI workflow architecture",
      "Classification & assessment product interfaces",
      "End-to-end API & model integration readiness",
    ],
    iconName: "brain",
  },
  {
    id: "fullstack-web",
    title: "Full-Stack Next.js & TypeScript Development",
    description:
      "Building responsive, accessible, production-structured web applications with App Router, TypeScript, and modern styling.",
    deliverables: [
      "App Router architecture & server/client boundaries",
      "Type-safe data models & validated API routes",
      "SEO metadata, accessibility & responsive UI",
    ],
    iconName: "code",
  },
  {
    id: "domain-platforms",
    title: "Domain-Focused Digital Platforms",
    description:
      "Developing tailored software for sustainability, financial inclusion, pharmacy operations, digital media, and e-commerce.",
    deliverables: [
      "Operational dashboards & inventory/sales workflows",
      "Community, media & marketplace experiences",
      "Case-study aligned product architecture",
    ],
    iconName: "layers",
  },
  {
    id: "ui-motion",
    title: "Modern UI/UX & Interactive Motion",
    description:
      "Crafting dark-mode-first interfaces with clear visual hierarchy, reusable component systems, and respectful Framer Motion transitions.",
    deliverables: [
      "Reusable design-system components",
      "Smooth, reduced-motion-aware animations",
      "Mobile-first navigation & clean layouts",
    ],
    iconName: "sparkles",
  },
];

export function getProjectBySlug(slug: string): ProjectEntry | undefined {
  return PROJECTS.find((project) => project.slug === slug);
}

export function getSiteMetadataBase(): URL {
  const configured = process.env.NEXT_PUBLIC_SITE_URL;
  if (configured) {
    try {
      return new URL(configured);
    } catch {
      return new URL("http://localhost:3000");
    }
  }
  return new URL("http://localhost:3000");
}

export const DEFAULT_METADATA: Metadata = {
  metadataBase: getSiteMetadataBase(),
  title: {
    default: `${DEVELOPER_PROFILE.displayName} — ${DEVELOPER_PROFILE.title}`,
    template: `%s | ${DEVELOPER_PROFILE.displayName}`,
  },
  description: DEVELOPER_PROFILE.tagline,
  keywords: [
    "ibrahim-jibril",
    "AI/ML Engineer",
    "Full-Stack Developer",
    "Next.js",
    "TypeScript",
    "GreenCredit AI",
    "EcoVision AI",
    "M-Care MCPMS",
    "Portfolio",
  ],
  authors: [{ name: DEVELOPER_PROFILE.displayName, url: DEVELOPER_PROFILE.githubUrl }],
  creator: DEVELOPER_PROFILE.displayName,
  openGraph: {
    type: "website",
    locale: "en_US",
    title: `${DEVELOPER_PROFILE.displayName} — ${DEVELOPER_PROFILE.title}`,
    description: DEVELOPER_PROFILE.tagline,
    siteName: DEVELOPER_PROFILE.brand,
  },
  twitter: {
    card: "summary_large_image",
    title: `${DEVELOPER_PROFILE.displayName} — ${DEVELOPER_PROFILE.title}`,
    description: DEVELOPER_PROFILE.tagline,
  },
};
