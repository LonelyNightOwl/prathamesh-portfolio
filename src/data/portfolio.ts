export interface ExternalLinks {
  github: string | null;
  demo: string | null;
  caseStudy: string | null;
  documentation: string | null;
}

export interface Project {
  name: string;
  description: string;
  technologies: string[];
  visual: "kyb" | "diligence" | "eco" | "mercury" | "rag" | "energy";
  links: ExternalLinks;
}

export interface Experience {
  company: string;
  team: string;
  role: string;
  period: string;
  focusAreas: string[];
}

export interface ResearchItem {
  title: string;
  kind: "publication" | "patent";
  details: string;
  url: string | null;
}

export interface Certification {
  name: string;
  issuer: string;
  url: string | null;
}

export interface Photo {
  title: string;
  category: string;
  description: string;
  src: string | null;
  alt: string;
}

export interface Profile {
  name: string;
  initials: string;
  positioning: string;
  location: string;
  email: string | null;
  linkedinUrl: string | null;
  githubUrl: string | null;
  resumeUrl: string | null;
}

export const profile: Profile = {
  name: "Prathamesh M. Naik",
  initials: "PMN",
  positioning: "AI × Technology × Business Strategy",
  location: "Bengaluru, India",
  email: "prathameshmnaik.8305@gmail.com",
  linkedinUrl: "https://www.linkedin.com/in/prathameshmnaik/",
  githubUrl: "https://github.com/LonelyNightOwl",
  resumeUrl: null,
};

export const visualAssets = {
  portrait: "./images/pmn-portrait.jpeg",
};

export const experiences: Experience[] = [
  {
    company: "Wipro Ltd.",
    team: "Microsoft Partnership Labs",
    role: "Agentic AI Solutions Intern",
    period: "July 2026 – December 2026",
    focusAreas: [
      "Microsoft Azure AI Services",
      "Microsoft Devops",
      "Microsoft Foundry",
      "Microsoft Copilot Studio",
      "AI-powered business solutions",
      "Stakeholder engagement and solutioning",
    ],
  },
  {
    company: "EdgeVerve Systems",
    team: "Infosys Finacle",
    role: "DTS Engineer Trainee",
    period: "May 2026 – December 2026",
    focusAreas: [
      "Java development",
      "Web development fundamentals",
      "HTML, CSS and JavaScript",
      "Node.js and Angular CLI",
      "Database Management Systems (MySQL)",
    ],
  },
];

export const projects: Project[] = [
  {
    name: "KYB 360",
    description: "Agentic AI business onboarding and due diligence platform.",
    technologies: [],
    visual: "kyb",
    links: { github: null, demo: null, caseStudy: null, documentation: null },
  },
  {
    name: "DueDiligenceOS",
    description: "AI due diligence intelligence platform.",
    technologies: [],
    visual: "diligence",
    links: { github: null, demo: null, caseStudy: null, documentation: null },
  },
  {
    name: "EcoLodger",
    description: "Carbon credit intelligence.",
    technologies: [],
    visual: "eco",
    links: { github: null, demo: null, caseStudy: null, documentation: null },
  },
  {
    name: "Mercury",
    description: "AI merchant intelligence and action platform.",
    technologies: [],
    visual: "mercury",
    links: { github: null, demo: null, caseStudy: null, documentation: null },
  },
  {
    name: "RAG-Based AI Teaching Assistant",
    description: "A teaching assistant built around retrieval-augmented generation.",
    technologies: [],
    visual: "rag",
    links: { github: null, demo: null, caseStudy: null, documentation: null },
  },
  {
    name: "IoT-Based Intelligent Energy Monitoring",
    description: "An IoT-based system for intelligent energy monitoring.",
    technologies: [],
    visual: "energy",
    links: { github: null, demo: null, caseStudy: null, documentation: null },
  },
];

export const researchItems: ResearchItem[] = [
  {
    title: "Smart Agriculture Monitor System",
    kind: "publication",
    details: "Springer · 2025",
    url: "https://link.springer.com/chapter/10.1007/978-981-96-7505-0_9",
  },
  {
    title: "Hexapod Robot Optimization",
    kind: "publication",
    details: "Elsevier / SSRN · 2025",
    url: "https://papers.ssrn.com/sol3/papers.cfm?abstract_id=5161888",
  },
  {
    title: "FuelSure: A System and Method for Real-Time Verification of Fuel Quantity and Quality Using a Multi-Sensor Embedded Architecture",
    kind: "patent",
    details: "Fuel Quantity Verification System (FQVS)",
    url: "https://search.patentassist.ai/patents/in/202641057481",
  },
];

export const skillGroups = [
  {
    name: "AI & Generative AI",
    skills: [
      "Generative AI",
      "Agentic AI",
      "Large Language Models (LLMs)",
      "AI Agents",
      "Retrieval-Augmented Generation (RAG)",
      "Prompt Engineering",
      "AI Workflows", "LLM Integration",
      "AI Automation",
      "AI Use-Case Identification",
      "Proof of Concept (POC) Development",
    ],
  },
  {
    name: "Programming & Development",
    skills: [
      "Python",
      "C",
      "C++",
      "SQL",
      "JavaScript",
      "TypeScript",
      "React",
      "HTML",
      "CSS",
      "Node.js",
      "Angular",
      "FastAPI",
      "Git/ GitHub",
    ],
  },
  {
    name: "Cloud & AI Platforms",
    skills: [
      "Microsoft Azure",
      "Azure AI Foundry",
      "Azure AI Search",
      "Azure OpenAI",
      "Azure Document Intelligence",
      "Microsoft Copilot Studio",
      "Microsoft Copilot",
      "Oracle Cloud Infrastructure (OCI)",
      "Google AI Studio",
    ],
  },
  {
    name: "Data & Analytics",
    skills: [
      "Microsoft Excel",
      "Microsoft Power BI",
      "MySQL",
      "Python (Pandas)",
      "Python (NumPy)",
      "Google Looker Studio",
      "Google Sheets",
      "Data Analysis",
      "Data Visualisation",
      "Dashboard Development",
    ],
  },
  {
    name: "Business & Product",
    skills: [
      "Business Analysis",
      "Product Thinking",
      "Product Discovery",
      "Requirements Analysis",
      "Market Research",
      "Competitive Analysis",
      "Strategic Analysis",
      "Business Case Analysis",
      "Structured Problem Solving (MECE)",
      "Data-Driven Decision Making",
      "Stakeholder Management",
      "Cross-functional Collaboration",
    ],
  },
  {
    name: "AI & Productivity Tools",
    skills: [
      "GitHub Copilot",
      "OpenAI Codex",
      "Claude Code",
      "Claude Cowork",
      "ChatGPT",
      "Google Gemini",
      "Google Opal",
      "Figma",
      "Microsoft Office Suite",
      "Google Workspace",
    ],
  },
];

export const certifications: Certification[] = [
  { name: "Oracle OCI Foundations", issuer: "Oracle", url: null },
  { name: "Oracle OCI Generative AI Professional", issuer: "Oracle", url: null },
  { name: "McKinsey Forward Program", issuer: "McKinsey", url: null },
  { name: "BCG Strategy Simulations", issuer: "Boston Consulting Group", url: null },
  { name: "Microsoft Azure AI Fundamentals", issuer: "Microsoft", url: null },
  { name: "Oracle Agentic AI Foundations", issuer: "Oracle", url: null },
];

export const photos: Photo[] = [
  {
    title: "Night sky",
    category: "Astrophotography",
    description: "Add an astrophotography image.",
    src: null,
    alt: "Astrophotography image to be added",
  },
  {
    title: "Open road",
    category: "Mobile photography",
    description: "Add a mobile photograph.",
    src: null,
    alt: "Mobile photograph to be added",
  },
  {
    title: "Built forms",
    category: "Architecture",
    description: "Add an architecture image.",
    src: null,
    alt: "Architecture photograph to be added",
  },
  {
    title: "Quiet places",
    category: "Landscapes",
    description: "Add a landscape image.",
    src: null,
    alt: "Landscape photograph to be added",
  },
  {
    title: "Small details",
    category: "Nature",
    description: "Add a nature image.",
    src: null,
    alt: "Nature photograph to be added",
  },
  {
    title: "Through the lens",
    category: "Camera photography",
    description: "Add a camera photograph.",
    src: null,
    alt: "Camera photograph to be added",
  },
];
