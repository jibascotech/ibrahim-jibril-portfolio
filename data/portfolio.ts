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
  implementedFeatures: string[];
  plannedFeatures: string[];
  externalUrl?: string;
  externalUrlLabel?: string;
  githubUrl?: string;
  accentFrom: string;
  accentTo: string;
  highlights: {
    label: string;
    value: string;
    isPlanned?: boolean;
  }[];
}

export interface SkillGroup {
  id: string;
  title: string;
  description: string;
  items: {
    name: string;
    note?: string;
    isPlanned?: boolean;
  }[];
}

export interface ExperienceItem {
  id: string;
  type: "experience" | "education" | "certification";
  period: string;
  role: string;
  organization: string;
  description: string;
  tags: string[];
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  deliverables: string[];
  iconName: "brain" | "code" | "layers" | "sparkles";
}

export const DEVELOPER_PROFILE = {
  fullName: "Ibrahim Jibril",
  displayName: "ibrahim-jibril",
  brand: "ibrahim-jibril",
  title: "AI/ML Engineer & Full-Stack Developer",
  location: "Zaria, Kaduna State, Nigeria",
  tagline:
    "Building innovative, practical, and impactful technology solutions across financial technology, environmental sustainability, digital media, and business management.",
  photo: {
    src: "/images/jibas.jpeg",
    width: 1422,
    height: 1600,
    alt: "Portrait of Ibrahim Jibril, AI/ML Engineer and Full-Stack Developer",
  },
  cvPath: "/documents/Ibrahim-Jibril-CV.pdf",
  cvDownloadFilename: "Ibrahim-Jibril-CV.pdf",
  contact: {
    email: "jibascotech@gmail.com",
    emailHref: "mailto:jibascotech@gmail.com",
    whatsappDisplay: "+2349065913043",
    whatsappHref: "https://wa.me/2349065913043",
    linkedinUrl: "https://www.linkedin.com/in/ibrahim-jibril-42582b430/",
    linkedinHandle: "linkedin.com/in/ibrahim-jibril-42582b430",
    githubUrl: "https://github.com/jibascotech",
    githubHandle: "github.com/jibascotech",
    location: "Zaria, Kaduna State, Nigeria",
    availabilityNote:
      "AI/ML Engineer & Full-Stack Developer · Zaria, Kaduna State, Nigeria",
  },
  professionalStatement: [
    "I am an AI/ML Engineer and Full-Stack Developer passionate about building innovative, practical, and impactful technology solutions. I combine software development, artificial intelligence, data-driven thinking, and modern web technologies to create digital products that address real-world challenges.",
    "My experience and project work span areas such as financial technology, environmental sustainability, digital media, and business management. Through projects including GreenCredit AI, EcoVision AI, WMA TV, and M-Care, I explore how technology can improve financial inclusion, promote environmental responsibility, empower communities, and streamline business operations.",
    "I work with technologies and tools including Python, PHP, JavaScript, TypeScript, React, Next.js, FastAPI, MySQL, PostgreSQL, Neon, Git, and GitHub. I am continuously developing my skills in machine learning, AI-powered applications, backend engineering, database management, and modern user-interface design.",
    "I believe technology should go beyond functionality: it should solve meaningful problems, create opportunities, and make a positive difference. My goal is to continue growing as an engineer, collaborate with innovative teams, and build reliable, scalable, and intelligent solutions that contribute to a better digital future.",
    "I build with purpose. I innovate through technology. I create solutions that matter.",
  ],
  languages: ["English", "Hausa"],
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
    badgeClass: "border-emerald-500/30 bg-emerald-500/10 text-emerald-300",
    dotClass: "bg-emerald-400",
  },
  deployed: {
    label: "Deployed",
    description: "Live in production with a verified public URL.",
    badgeClass: "border-sky-500/30 bg-sky-500/10 text-sky-300",
    dotClass: "bg-sky-400",
  },
  ongoing: {
    label: "Ongoing",
    description:
      "Active project with implemented components documented; public deployment or final metrics are not claimed unless verified.",
    badgeClass: "border-violet-500/30 bg-violet-500/10 text-violet-300",
    dotClass: "bg-violet-400",
  },
  planned: {
    label: "Planned",
    description: "Scoped development project awaiting build completion.",
    badgeClass: "border-amber-500/30 bg-amber-500/10 text-amber-300",
    dotClass: "bg-amber-400",
  },
  reference: {
    label: "Reference",
    description:
      "External reference project showcased for inspiration; no ownership or contribution claimed by Ibrahim Jibril.",
    badgeClass: "border-blue-500/30 bg-blue-500/10 text-blue-300",
    dotClass: "bg-blue-400",
  },
};

export const PROJECTS: ProjectEntry[] = [
  {
    slug: "green-credit-ai",
    title: "GreenCredit AI",
    category: "AI & FinTech",
    status: "ongoing",
    statusNote:
      "Documented project by Ibrahim Jibril combining a PHP frontend, FastAPI microservice, REST API endpoints, and SQLite audit logging. Public production URL and verified user metrics are not claimed.",
    isReference: false,
    ownershipNote:
      "Developed by Ibrahim Jibril (architecture and implementation documented in CV).",
    summary:
      "AI-powered financial inclusion prediction and sustainable business assessment platform.",
    overview:
      "GreenCredit AI is a financial technology application combining machine-learning-based financial inclusion prediction, sustainable business assessment, and an analytics dashboard. Its architecture pairs a PHP frontend with a FastAPI microservice, API endpoints, and SQLite audit logging.",
    conceptsAndStack: [
      "Python",
      "FastAPI",
      "PHP",
      "SQLite",
      "REST API",
      "ML Prediction",
      "Analytics Dashboard",
    ],
    stackLabel: "Technologies & Concepts",
    implementedFeatures: [
      "Machine-learning-based financial inclusion prediction workflow",
      "Sustainable business assessment logic and analytics dashboard",
      "PHP frontend integrated with a FastAPI microservice and API endpoints",
      "SQLite audit logging for assessment records",
    ],
    plannedFeatures: [
      "Public live deployment URL and repository showcase verification",
      "Verified field evaluation metrics once external testing is documented",
    ],
    githubUrl: DEVELOPER_PROFILE.contact.githubUrl,
    accentFrom: "from-violet-500/25",
    accentTo: "to-emerald-500/20",
    highlights: [
      { label: "Domain", value: "AI & FinTech / Financial Inclusion" },
      {
        label: "Implemented Architecture",
        value: "PHP frontend, FastAPI microservice, REST APIs, SQLite logging",
      },
      { label: "Status", value: "Ongoing (Live deployment not claimed)" },
      {
        label: "Public URL / Metrics",
        value: "Pending verified production link & benchmark disclosure",
        isPlanned: true,
      },
    ],
  },
  {
    slug: "ecovision-ai",
    title: "EcoVision AI",
    category: "AI & Sustainability",
    status: "ongoing",
    statusNote:
      "Developed by Ibrahim Jibril as an environmental technology platform with a Palladan, Zaria, Kaduna State, Nigeria case-study focus. Live deployment URL and field metrics are not claimed until verified.",
    isReference: false,
    ownershipNote:
      "Developed by Ibrahim Jibril (case-study focus in Palladan, Zaria, Kaduna State, Nigeria).",
    summary:
      "AI-powered waste classification and digital waste-management platform, with a Palladan, Zaria, Kaduna State, Nigeria case-study focus.",
    overview:
      "EcoVision AI is an environmental technology platform built for AI-assisted waste classification, collection workflows, recycling participation, and community rewards, grounded in a Palladan, Zaria, Kaduna State, Nigeria case-study focus.",
    caseStudyLocation: "Palladan, Zaria, Kaduna State, Nigeria",
    conceptsAndStack: [
      "AI Waste Classification",
      "Collection Workflows",
      "Recycling Participation",
      "Community Rewards",
      "Palladan, Zaria Case Study",
    ],
    stackLabel: "Domain Focus & Capabilities",
    implementedFeatures: [
      "Waste classification and digital waste-management workflow design",
      "Collection coordination, recycling participation, and community rewards model",
      "Localized case-study framing for Palladan, Zaria, Kaduna State, Nigeria",
    ],
    plannedFeatures: [
      "Public production deployment and verified community usage metrics",
      "Additional demonstration dataset validation",
    ],
    githubUrl: DEVELOPER_PROFILE.contact.githubUrl,
    accentFrom: "from-blue-500/25",
    accentTo: "to-teal-500/20",
    highlights: [
      {
        label: "Case-Study Location",
        value: "Palladan, Zaria, Kaduna State, Nigeria",
      },
      {
        label: "Core Workflows",
        value: "Waste classification, collection, recycling & community rewards",
      },
      { label: "Status", value: "Ongoing (Case-study build)" },
      {
        label: "Public Deployment",
        value: "Pending verified production URL & measured outcomes",
        isPlanned: true,
      },
    ],
  },
  {
    slug: "wma-tv-she-speaks-power",
    title: "WMA TV / She Speaks Power",
    category: "Digital Media",
    status: "ongoing",
    statusNote:
      "Developed by Ibrahim Jibril using PHP, Neon-hosted PostgreSQL, SQL/PDO connectivity, and XAMPP/Apache. Cloudinary media storage is planned and not claimed as completed.",
    isReference: false,
    ownershipNote:
      "Developed by Ibrahim Jibril (PHP & Neon PostgreSQL architecture documented in CV).",
    summary:
      "PHP digital media and publishing platform focused on women's voices, stories, and empowerment.",
    overview:
      "WMA TV / She Speaks Power is a PHP-based digital media and publishing platform dedicated to amplifying women's stories, voices, and empowerment. Database connectivity uses Neon-hosted PostgreSQL with SQL/PHP PDO and local development via XAMPP/Apache, with Cloudinary planned for media storage.",
    conceptsAndStack: [
      "PHP",
      "PHP PDO",
      "Neon PostgreSQL",
      "SQL",
      "XAMPP / Apache",
      "Cloudinary (Planned)",
    ],
    stackLabel: "Technologies & Concepts",
    implementedFeatures: [
      "PHP-based digital media and storytelling publishing platform",
      "Neon-hosted PostgreSQL database integration using SQL and PHP PDO",
      "Local development workflow configured with XAMPP and Apache",
    ],
    plannedFeatures: [
      "Cloudinary media-storage integration (planned; not yet completed)",
      "Verified public production URL",
    ],
    githubUrl: DEVELOPER_PROFILE.contact.githubUrl,
    accentFrom: "from-purple-500/25",
    accentTo: "to-pink-500/20",
    highlights: [
      { label: "Domain", value: "Digital Media & Women's Empowerment" },
      {
        label: "Implemented Stack",
        value: "PHP, SQL / PHP PDO, Neon PostgreSQL, XAMPP / Apache",
      },
      {
        label: "Planned Integration",
        value: "Cloudinary media-storage integration (planned)",
        isPlanned: true,
      },
      { label: "Status", value: "Ongoing" },
    ],
  },
  {
    slug: "m-care-mcpms",
    title: "M-Care MCPMS",
    category: "Enterprise / Healthcare Software",
    status: "ongoing",
    statusNote:
      "PHP/MySQL pharmacy management system worked on by Ibrahim Jibril, supporting inventory and sales workflows with careful protection of live business records.",
    isReference: false,
    ownershipNote:
      "Worked on by Ibrahim Jibril (PHP/MySQL pharmacy management system).",
    summary: "PHP/MySQL pharmacy management system.",
    overview:
      "M-Care Modern Pharmacy Management System (MCPMS) is a PHP and MySQL enterprise software system supporting day-to-day pharmacy operations, including inventory and sales workflows, built with close attention to protecting live business records.",
    conceptsAndStack: [
      "PHP",
      "MySQL",
      "SQL",
      "Inventory Workflows",
      "Sales Workflows",
      "Data Integrity",
    ],
    stackLabel: "Technologies & Concepts",
    implementedFeatures: [
      "PHP/MySQL pharmacy inventory management workflows",
      "Point-of-sale and sales tracking workflows",
      "Operational safeguards focused on protecting live business records",
    ],
    plannedFeatures: [
      "Public demonstration environment (separate from live business records)",
    ],
    githubUrl: DEVELOPER_PROFILE.contact.githubUrl,
    accentFrom: "from-indigo-500/25",
    accentTo: "to-cyan-500/20",
    highlights: [
      { label: "Domain", value: "Pharmacy & Business Management Software" },
      { label: "Implemented Stack", value: "PHP & MySQL" },
      {
        label: "Core Focus",
        value: "Inventory workflows, sales workflows & live record protection",
      },
      { label: "Status", value: "Ongoing" },
    ],
  },
  {
    slug: "public-marketplace",
    title: "Public Marketplace",
    category: "E-Commerce & Marketplace",
    status: "planned",
    statusNote:
      "Preserved as a Planned concept entry; implementation details and public deployment are pending.",
    isReference: false,
    ownershipNote:
      "Planned portfolio concept by Ibrahim Jibril (not claimed as completed).",
    summary: "Planned e-commerce and marketplace development project.",
    overview:
      "Public Marketplace is a planned e-commerce and marketplace concept exploring multi-seller product discovery and streamlined digital commerce workflows.",
    conceptsAndStack: ["E-Commerce", "Marketplace Architecture", "Planned Build"],
    stackLabel: "Domain Focus & Capabilities",
    implementedFeatures: [
      "Initial product concept and marketplace workflow scoping",
    ],
    plannedFeatures: [
      "Full-stack marketplace implementation and seller workflows",
      "Repository publication and deployment verification",
    ],
    githubUrl: DEVELOPER_PROFILE.contact.githubUrl,
    accentFrom: "from-blue-500/25",
    accentTo: "to-violet-500/20",
    highlights: [
      { label: "Domain", value: "E-Commerce & Digital Marketplace" },
      { label: "Status", value: "Planned (Awaiting build)" },
      {
        label: "Implementation",
        value: "Planned — no completed features or live metrics claimed",
        isPlanned: true,
      },
    ],
  },
  {
    slug: "samaru-waste",
    title: "Samaru Waste",
    category: "Software Development & Sustainability",
    status: "reference",
    statusNote:
      "External Reference Project. Ownership and development contributions are NOT claimed by Ibrahim Jibril.",
    isReference: true,
    ownershipNote:
      "External Reference Project — Showcased strictly for sustainability and architectural reference. Ibrahim Jibril does not claim ownership or development contribution.",
    summary:
      "Digital waste management and recycling platform encouraging responsible waste disposal and community participation.",
    overview:
      "Samaru Waste is listed strictly as an external sustainability and software reference project. It illustrates how a digital waste management and recycling platform can combine modern web technologies with USSD and Cardano concepts to encourage community participation.",
    conceptsAndStack: [
      "TypeScript",
      "React",
      "Next.js",
      "USSD Concepts",
      "Cardano Concepts",
    ],
    stackLabel: "Technologies & Concepts",
    implementedFeatures: [
      "Referenced concepts: responsible waste disposal and community participation flows",
    ],
    plannedFeatures: [
      "External reference entry — not developed or owned by Ibrahim Jibril",
    ],
    externalUrl:
      "https://ismail-ahmad-portfolio-rho.vercel.app/projects/samaru-waste",
    externalUrlLabel: "View External Reference",
    accentFrom: "from-sky-500/25",
    accentTo: "to-indigo-500/20",
    highlights: [
      { label: "Classification", value: "External Reference Project" },
      {
        label: "Attribution",
        value: "No ownership or development contribution claimed by Ibrahim Jibril",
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
      "External Reference Project. Ownership and development contributions are NOT claimed by Ibrahim Jibril.",
    isReference: true,
    ownershipNote:
      "External Reference Project — Listed strictly as an external commerce platform reference. Ibrahim Jibril does not claim ownership or development contribution.",
    summary: "Commerce platform included strictly as an external reference.",
    overview:
      "TrustCart is included strictly as an external commerce platform reference for product and user-experience inspiration. No ownership or development contribution is claimed by Ibrahim Jibril.",
    conceptsAndStack: ["Commerce Platform", "FinTech", "External Reference"],
    stackLabel: "Domain Focus & Capabilities",
    implementedFeatures: [
      "Referenced for external e-commerce and FinTech product flow patterns",
    ],
    plannedFeatures: [
      "External reference entry — not developed or owned by Ibrahim Jibril",
    ],
    externalUrl: "https://truscart.vercel.app/",
    externalUrlLabel: "Visit External Reference",
    accentFrom: "from-violet-500/25",
    accentTo: "to-blue-500/20",
    highlights: [
      { label: "Classification", value: "External Reference Project" },
      {
        label: "Attribution",
        value: "No ownership or development contribution claimed by Ibrahim Jibril",
      },
      { label: "Category", value: "Commerce Platform" },
      { label: "Reference URL", value: "truscart.vercel.app" },
    ],
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: "programming-frameworks",
    title: "Programming, Frameworks & APIs",
    description:
      "Core languages and modern full-stack frameworks used to build responsive web applications and AI-enabled backends.",
    items: [
      { name: "Python & FastAPI", note: "Backend APIs & ML-enabled microservices" },
      { name: "PHP & PHP PDO", note: "Server-side web applications & database connectivity" },
      { name: "JavaScript & TypeScript", note: "Type-safe frontend and full-stack logic" },
      { name: "React, Next.js, HTML & CSS", note: "Modern responsive UI & App Router" },
    ],
  },
  {
    id: "databases-cloud",
    title: "Databases, Cloud & Tooling",
    description:
      "Relational databases, cloud-hosted data stores, deployment workflows, and analytics visualization.",
    items: [
      { name: "PostgreSQL & Neon", note: "Cloud-hosted relational database workflows" },
      { name: "MySQL, SQLite & SQL", note: "Structured schema & audit logging" },
      { name: "Git, GitHub, XAMPP, Apache & Vercel", note: "Version control, local servers & hosting" },
      {
        name: "Cloudinary",
        note: "Planned media-storage integration",
        isPlanned: true,
      },
    ],
  },
  {
    id: "analytics-support",
    title: "AI/ML, Analytics & IT Support",
    description:
      "Applied machine learning workflows, interactive dashboards, mapping tools, and hands-on technical support.",
    items: [
      { name: "Machine Learning & AI Applications", note: "Prediction & waste classification workflows" },
      { name: "Chart.js, Data Dashboards & Leaflet", note: "Data visualization & mapping interfaces" },
      { name: "REST API Development", note: "Frontend-to-microservice integration" },
      { name: "IT & Technical Support", note: "Computer troubleshooting, maintenance & networking" },
    ],
  },
];

export const EXPERIENCE_ITEMS: ExperienceItem[] = [
  {
    id: "freelance-web-it",
    type: "experience",
    period: "Professional Experience",
    role: "Freelance Web Design & IT Support",
    organization: "Independent · Zaria, Kaduna State, Nigeria",
    description:
      "Web interface design and development, computer troubleshooting, and practical IT support across software and hardware environments.",
    tags: ["Web Design", "Full-Stack Development", "IT Support"],
  },
  {
    id: "network-maintenance",
    type: "experience",
    period: "Technical Experience",
    role: "Network Installation & Computer Maintenance",
    organization: "Practical Technical Operations",
    description:
      "Hands-on experience supporting network installation, computer setup, routine maintenance, and diagnostic troubleshooting.",
    tags: ["Networking", "CCNA Level 1", "Hardware Maintenance"],
  },
  {
    id: "furniture-engineering",
    type: "experience",
    period: "Practical Work",
    role: "Furniture Design & Practical Engineering Work",
    organization: "Applied Fabrication & Design",
    description:
      "Hands-on practical work involving design, fabrication-related tasks, and structured problem-solving.",
    tags: ["Design", "Fabrication", "Problem Solving"],
  },
  {
    id: "edu-hnd",
    type: "education",
    period: "2026",
    role: "HND, Software & Web Development",
    organization: "NILEST, Zaria",
    description:
      "Higher National Diploma in Software & Web Development, building on National Diploma studies in Computer Science (NILEST, Zaria, 2023).",
    tags: ["HND Software & Web Development (2026)", "ND Computer Science (2023)"],
  },
  {
    id: "certs-training",
    type: "certification",
    period: "Certifications & Training",
    role: "CCNA Level 1 · IITA Training · MSSN Program",
    organization: "Verified Credentials & Training",
    description:
      "Foundational networking certification (CCNA Level 1) alongside IITA Training and MSSN Program participation. Prior schooling: WAEC (Ibrahim Bello Memorial School, 2018), JSCE (GSS Jama'a, 2015), FSLC (Palladan Model Primary School, 2012).",
    tags: ["CCNA Level 1", "IITA Training", "MSSN Program", "English & Hausa"],
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: "ai-ml-systems",
    title: "AI & ML Application Engineering",
    description:
      "Designing practical AI-driven workflows such as inclusion prediction, waste classification, and decision-support dashboards backed by FastAPI microservices.",
    deliverables: [
      "Problem scoping & AI workflow architecture",
      "FastAPI ML microservices & REST endpoints",
      "Classification & assessment product interfaces",
    ],
    iconName: "brain",
  },
  {
    id: "fullstack-web",
    title: "Full-Stack Web & Database Engineering",
    description:
      "Building responsive, database-backed web applications with Next.js, React, TypeScript, PHP, Python, PostgreSQL (Neon), MySQL, and SQLite.",
    deliverables: [
      "App Router & modern PHP/React architectures",
      "Relational schema design with PostgreSQL, MySQL & SQLite",
      "Validated API integrations & record integrity",
    ],
    iconName: "code",
  },
  {
    id: "domain-platforms",
    title: "Domain-Focused Digital Platforms",
    description:
      "Developing tailored software for financial inclusion, environmental sustainability, pharmacy operations, and digital publishing.",
    deliverables: [
      "Operational inventory & sales dashboards",
      "Analytics & mapping interfaces (Chart.js, Leaflet)",
      "Community & media publishing platforms",
    ],
    iconName: "layers",
  },
  {
    id: "ui-motion",
    title: "Modern UI/UX & IT Support",
    description:
      "Crafting responsive interfaces with clear visual hierarchy alongside practical IT troubleshooting, system setup, and network installation support.",
    deliverables: [
      "Accessible, responsive Tailwind CSS interfaces",
      "Smooth, reduced-motion-aware transitions",
      "System maintenance & technical troubleshooting",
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
    default: `${DEVELOPER_PROFILE.displayName} (${DEVELOPER_PROFILE.fullName}) — ${DEVELOPER_PROFILE.title}`,
    template: `%s | ${DEVELOPER_PROFILE.displayName}`,
  },
  description: DEVELOPER_PROFILE.tagline,
  keywords: [
    "Ibrahim Jibril",
    "ibrahim-jibril",
    "AI/ML Engineer",
    "Full-Stack Developer",
    "Zaria Kaduna State Nigeria",
    "Python",
    "FastAPI",
    "PHP",
    "Next.js",
    "TypeScript",
    "PostgreSQL",
    "GreenCredit AI",
    "EcoVision AI",
    "WMA TV",
    "M-Care MCPMS",
  ],
  authors: [
    {
      name: DEVELOPER_PROFILE.fullName,
      url: DEVELOPER_PROFILE.contact.githubUrl,
    },
  ],
  creator: DEVELOPER_PROFILE.displayName,
  openGraph: {
    type: "website",
    locale: "en_US",
    title: `${DEVELOPER_PROFILE.displayName} (${DEVELOPER_PROFILE.fullName}) — ${DEVELOPER_PROFILE.title}`,
    description: DEVELOPER_PROFILE.tagline,
    siteName: DEVELOPER_PROFILE.brand,
  },
  twitter: {
    card: "summary_large_image",
    title: `${DEVELOPER_PROFILE.displayName} — ${DEVELOPER_PROFILE.title}`,
    description: DEVELOPER_PROFILE.tagline,
  },
};
