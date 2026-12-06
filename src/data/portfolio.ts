export interface ExternalLinks {
  github: string | null;
  demo: string | null;
  caseStudy: string | null;
  documentation: string | null;
}

export interface Project {
  category: "AI & Agentic Systems" | "IoT, Sustainability & Engineering" | "Business, Finance & Strategy";
  name: string;
  description: string;
  technologies: string[];
  visual: "kyb" | "bank" | "mercury" | "legal" | "telecom" | "pricing" | "cloud" | "commerce" | "diligence" | "vista" | "eco" | "fuel" | "strategy" | "finance" | "industry";
  details?: {
    problem?: string;
    solution?: string;
    capabilities?: { title: string; description: string }[];
    architecture?: string;
    plannedItems?: string[];
    outcome?: string;
    researchScope?: string;
    centralQuestion?: string;
    methodology?: string[];
    association?: string;
    patentTitle?: string;
    technologyNote?: string;
  };
  links: ExternalLinks & { patent?: string | null };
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
  category: "Consulting & Business Strategy" | "AI, Cloud & Technology";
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
    category: "AI & Agentic Systems",
    name: "KYB 360",
    description: "AI-powered business onboarding that automates document verification, business validation, UBO discovery, ownership verification and compliance investigations through 9 specialised AI agents and 11 agentic workflows.",
    visual: "kyb",
    technologies: [
      "Microsoft AI Foundry",
      "Azure OpenAI — GPT-4o",
      "Azure AI Document Intelligence",
      "Python",
      "FastAPI",
      "React",
      "TypeScript",
      "Azure Blob Storage",
      "Microsoft Azure App services",
    ],
    details: {
      capabilities: [
        { title: "Document intelligence", description: "Extracts and cross-verifies business and ownership documents to identify inconsistencies." },
        { title: "Business registry verification", description: "Checks business legitimacy, certificates and submitted information against registry records." },
        { title: "UBO discovery and ownership mapping", description: "Analyses ownership records, identifies direct and indirect shareholders, and visualises ownership connections." },
        { title: "UBO identification and verification", description: "Identifies individuals with 15% or more ownership and routes qualifying individuals through CIP/KYC checks." },
        { title: "Compliance screening and risk assessment", description: "Screens individuals against media, sanctions and PEP registries, then prepares a risk score and recommendation." },
        { title: "Human review", description: "Supports approval, rejection, Enhanced Due Diligence escalation or manual verification." },
      ],
    },
    links: {
      github: null,
      demo: "https://kyb360-a4g7a4cfg6dvdvcx.eastus2-01.azurewebsites.net/",
      caseStudy: null,
      documentation: null,
    },
  },
  {
    category: "AI & Agentic Systems",
    name: "BankOS – CIP",
    description: "AI-powered Customer Identification Program for digital banking onboarding, document intelligence, SSN validation and multimodal identity verification.",
    visual: "bank",
    technologies: [
      "Microsoft AI Foundry",
      "Azure OpenAI — GPT-4o",
      "Azure AI Document Intelligence",
      "Azure AI Face",
      "Azure Speech Services",
      "Python 3.12",
      "Microsoft Azure App services",

    ],
    details: {
      capabilities: [
        { title: "Document intelligence", description: "Detects and classifies identity documents, extracts relevant information and cross-verifies documents." },
        { title: "SSN validation", description: "Validates the submitted Social Security Number within the customer identification workflow." },
        { title: "Facial verification", description: "Compares a live selfie with the photograph extracted from an identity document." },
        { title: "Visual liveness detection", description: "Guides facial actions such as turning left, turning right and blinking, then evaluates the visual input." },
        { title: "Voice identity verification", description: "Captures a spoken phrase, transcribes it and compares the transcript with the displayed phrase." },
        { title: "Customer review", description: "Consolidates results for human approval, rejection or escalation." },
      ],
    },
    links: {
      github: null,
      demo: "https://microsoft-agent-factory.azurewebsites.net/solutions/bankos-cip",
      caseStudy: null,
      documentation: null,
    },
  },
  {
    category: "AI & Agentic Systems",
    name: "Mercury",
    description: "GenAI merchant intelligence platform that analyses payment transactions, failed-payment patterns, revenue trends and business risks to generate operational recommendations.",
    visual: "mercury",
    technologies: [
      "Google Gemini 3.7 Flash",
      "Agentic AI workflows",
      "Specialist routing",
      "Policy guardrails",
      "Python 3.12",
    ],
    details: {
      capabilities: [
        { title: "Transaction intelligence", description: "Analyses synthetic payment datasets and identifies failed-payment patterns." },
        { title: "Revenue and risk analysis", description: "Evaluates revenue trends and potential business risks." },
        { title: "Merchant operations", description: "Structures operations across revenue, recovery, risk, reconciliation and growth." },
        { title: "Reasoning and recommendations", description: "Uses specialist workflows and agent routing to generate contextual, explainable recommendations." },
        { title: "Governance", description: "Applies policy guardrails and audit logging." },
      ],
      association: "Razorpay AI Buildathon 2026",
    },
    links: {
      github: "https://github.com/LonelyNightOwl/Mercury",
      demo: null,
      caseStudy: null,
      documentation: null,
    },
  },
  {
    category: "AI & Agentic Systems",
    name: "LegalOS",
    description: "AI legal intelligence platform that compares corporate documents and policies to identify compliance gaps and recommend changes during mergers and acquisitions.",
    visual: "legal",
    technologies: [
      "Microsoft AI Foundry",
      "Microsoft Azure AI Search",
      "Retrieval-Augmented Generation (RAG)",
      "Large Language Models (LLMs)",
      "Microsoft Azure App services",
      "Python FastAPI",
      "React TypeScript",
    ],
    details: {
  capabilities: [
    {
      title: "Merger mode",
      description:
        "Compares two companies' legal documents, identifies policy differences and compliance gaps, and recommends changes for a unified operating structure."
    },
    {
      title: "Acquisition mode",
      description:
        "Uses the acquiring company's policies as the reference framework and recommends changes to align the acquired company's policies with the acquirer's standards."
    },
    {
      title: "Contract AI",
      description:
        "Analyses uploaded contracts, extracts key clauses, obligations, responsibilities and potential risks. Integrated with a RAG-powered Copilot that understands the entire contract and answers contextual questions through natural language."
    },
    {
      title: "Compliance AI",
      description:
        "Evaluates company policies against regulatory frameworks, such as European Union AI policies. Classifies policies into Safe, Moderate Risk and High Compliance Risk categories, and recommends revised wording that addresses compliance issues while minimising disruption to the company and its employees."
    },
    {
      title: "Risk AI",
      description:
        "Performs focused contract risk assessment by identifying and highlighting low-, medium- and high-risk clauses. Evaluates the overall contract risk profile and determines whether the contract presents significant risks."
    }
  ],
    },
    links: {
      github: null,
      demo: "https://legal-os.azurewebsites.net/login/",
      caseStudy: null,
      documentation: null,
    },
  },
  {
    category: "AI & Agentic Systems",
    name: "RIA - Telecom Intelligence",
    description: "AI customer intelligence platform that analyses telecom complaint patterns, priority and historical signals to identify churn risk and prioritise retention work.",
    visual: "telecom",
    technologies: [
      "Azure OpenAI — GPT-4o",
      "Microsoft AI Foundry",
      "Microsoft Azure App services",
      "Python fastAPI",
      "React TypeScript",
    ],
    details: {
      capabilities: [
        { title: "Complaint prioritisation", description: "Classifies complaints as High, Medium or Low priority and supports priority and time-period filters." },
        { title: "Churn analysis", description: "Evaluates historical signals, complaint types and pending complaints to generate churn scores." },
        { title: "Retention intelligence", description: "Helps service teams prioritise complaint resolution and retention strategies by churn risk." },
      ],
    },
    links: {
      github: null,
      demo: "https://ria-telecomintelligence-f2gvh3cfc7dce0gs.eastus2-01.azurewebsites.net/login?next=%2Fdashboard",
      caseStudy: null,
      documentation: null,
    },
  },
  {
    category: "AI & Agentic Systems",
    name: "PriceIQ",
    description: "Pricing intelligence platform for competitive pricing decisions and product profitability through competitor monitoring and historical price optimisation.",
    visual: "pricing",
    technologies: [
      "Azure OpenAI — GPT-4o",
      "Microsoft AI Foundry",
      "Microsoft Azure App services",
      "Python fastAPI",
      "React TypeScript",
    ],
    details: {
      capabilities: [
        { title: "Dynamic pricing", description: "Monitors competitor app prices against the product catalogue. It can automatically reduce prices by up to 5% within configured guardrails; larger changes require administrator approval." },
        { title: "Price optimisation", description: "Analyses 12 months of monthly price, revenue and unit data to recommend increasing, reducing or retaining prices." },
      ],
    },
    links: {
      github: null,
      demo: "https://priceiq-eyg2ahcnenaehfgc.eastus2-01.azurewebsites.net/",
      caseStudy: null,
      documentation: null,
    },
  },
  {
    category: "AI & Agentic Systems",
    name: "Azure Solution Advisor",
    description: "AI solution advisory platform that translates business problems into technology recommendations, risk analysis and deployment cost estimates.",
    visual: "cloud",
    technologies: [
      "Azure OpenAI — GPT-4",
      "Microsoft AI Foundry",
      "Azure App Services",
    ],
    details: {
      capabilities: [
        { title: "Business problem assessment", description: "Accepts a business problem and determines whether the user has a proposed solution." },
        { title: "Solution discovery and optimisation", description: "Recommends a solution or reviews an existing proposal for fit, risks and optimisation opportunities." },
        { title: "Technology service advisory", description: "Recommends required services or reviews selected primary and supporting services." },
        { title: "Solution planning", description: "Produces a structured plan with recommendations, services, risks and key findings." },
        { title: "Pricing intelligence", description: "Uses Microsoft's retail pricing information to estimate application running costs." },
      ],
    },
    links: {
      github: null,
      demo: "https://azure-solution-advisor-bmc0g7btcudsaqa9.eastus2-01.azurewebsites.net/",
      caseStudy: null,
      documentation: null,
    },
  },
  {
    category: "AI & Agentic Systems",
    name: "Smart E-commerce Agent",
    description: "AI shopping platform for product discovery, personalised recommendations and purchase savings.",
    visual: "commerce",
    technologies: [
      "Azure OpenAI — GPT-4o",
      "Microsoft AI Foundry",
      "Microsoft Azure App services",
      "Azure AI Vision",
      "Python fastAPI",
      "React TypeScript",
    ],
    details: {
      capabilities: [
        { title: "AI similarity match", description: "Finds similar lower-priced catalogue products and shows match confidence, price differences and potential savings." },
        { title: "Smart shopping", description: "Uses a conversational assistant to find catalogue products based on natural-language needs, occasions and budgets." },
        { title: "Price optimisation agent", description: "Compares available discounts and card offers to recommend a coupon and payment-card combination." },
      ],
    },
    links: {
      github: null,
      demo: "https://ecommerce-chatbot-hgeyh8gnaffgdzfd.eastus-01.azurewebsites.net/",
      caseStudy: null,
      documentation: null,
    },
  },
  {
    category: "AI & Agentic Systems",
    name: "DueDiligenceOS",
    description: "Enterprise GenAI platform for M&A and investment due diligence, using document intelligence, retrieval, risk identification and research synthesis.",
    visual: "diligence",
    technologies: [
      "Microsoft Azure",
      "Microsoft Azure AI Foundry",
      "Large Language Models",
      "Retrieval-Augmented Generation (RAG)",
      "AI workflows",
      "Document intelligence",
      "Dual-search and retrieval pipelines",
    ],
    details: {
      capabilities: [
        { title: "Document research", description: "Processes large document collections and retrieves relevant information through dual-search pipelines." },
        { title: "Risk identification", description: "Extracts findings and potential risks from due diligence documents." },
        { title: "Research synthesis", description: "Generates structured executive summaries for document-based investigations." },
      ],
    },
    links: {
      github: "https://github.com/LonelyNightOwl/DiligenceOS",
      demo: null,
      caseStudy: null,
      documentation: null,
    },
  },
  {
    category: "AI & Agentic Systems",
    name: "Vista AI",
    description: "Visual intelligence platform for virtual fashion visualisation, AI room redesign and augmented product placement.",
    visual: "vista",
technologies: [
      "Azure OpenAI — GPT-4o",
      "Microsoft AI Foundry",
      "Microsoft Azure App services",
      "Python fastAPI",
      "React TypeScript",
    ],
        details: {
      capabilities: [
        { title: "Mirror AI — virtual dressing room", description: "Combines a customer photo with a selected catalogue clothing item to visualise an outfit." },
        { title: "Envision AI — room transformation", description: "Uses a room image, natural-language redesign instructions and catalogue products to create a redesigned room and identify the products used." },
        { title: "Placeit AI — spatial placement", description: "Places a selected product representation into a camera view of the user's surroundings." },
      ],
    },
    links: { github: null, demo: null, caseStudy: null, documentation: null },
  },
  {
    category: "IoT, Sustainability & Engineering",
    name: "EcoLodger",
    description: "IoT energy and carbon intelligence platform designed to integrate with solar installations, monitor renewable generation and grid displacement, and estimate potential carbon credits.",
    visual: "eco",
    technologies: [
      "ESP32",
      "IoT",
      "Google Looker Studio",
      "Energy metering",
      "LLM-based carbon estimation workflow",
    ],
    details: {
      capabilities: [
        { title: "Energy architecture", description: "Designed around existing solar installations, separate critical and non-critical loads, and break-before-make grid-solar switching." },
        { title: "Energy monitoring", description: "Tracks solar generation and consumption with separate metering and structured records." },
        { title: "Energy intelligence", description: "Visualises operational KPIs, energy performance and dashboard-based energy accounting." },
        { title: "Carbon intelligence", description: "Uses generation and grid-displacement data to estimate potential credits and maintain audit-supporting logs." },
      ],
      architecture: "Designed to integrate with existing solar installations; hardware implementation status is not confirmed.",
      plannedItems: ["Smart-meter integration"],
      technologyNote: "Hardware integration completion status is not confirmed.",
    },
    links: { github: null, demo: null, caseStudy: null, documentation: null },
  },
  {
    category: "IoT, Sustainability & Engineering",
    name: "Fuel Verification System",
    description: "Patented multi-sensor system designed to verify fuel quantity and quality in real time.",
    visual: "fuel",
    technologies: [],
    details: {
      capabilities: [
        { title: "Multi-sensor verification", description: "Combines sensor inputs for real-time fuel quantity and quality verification." },
      ],
      patentTitle: "A System for Real-Time Verification of Fuel Quantity and Quality Using a Multi-Sensor Architecture.",
      technologyNote: "Specific sensors, controllers, communication protocols and software technologies are not yet confirmed.",
    },
    links: {
      github: null,
      demo: null,
      caseStudy: null,
      documentation: null,
      patent: "https://search.patentassist.ai/patents/in/202641057481",
    },
  },
  {
    category: "Business, Finance & Strategy",
    name: "Market Entry Strategy",
    description: "Ground-level market research and location strategy to help a local food-business owner choose an expansion location in a competitive area.",
    visual: "strategy",
    technologies: [],
    details: {
      capabilities: [
        { title: "On-ground market research", description: "Studied food shops, stalls and competitor locations across a crowded commercial area." },
        { title: "Competitor and pricing analysis", description: "Compared commodity prices and competitor positioning across nearby locations." },
        { title: "Location assessment", description: "Evaluated footfall and competition to identify a location opportunity." },
        { title: "Expansion recommendation", description: "Presented a location-specific market-entry and expansion strategy." },
      ],
      outcome: "Within approximately seven months, the recommended area developed into a cluster of around 7–8 food shops and stalls.",
      methodology: [
        "On-ground market research",
        "Competitor benchmarking",
        "Commodity price comparison",
        "Location analysis",
        "Market opportunity assessment",
        "Strategic expansion planning",
      ],
      technologyNote: "No specific software stack has been confirmed.",
    },
    links: { github: null, demo: null, caseStudy: null, documentation: null },
  },
  {
    category: "Business, Finance & Strategy",
    name: "Eternal Limited Financial Analysis",
    description: "Financial and strategic analysis of Eternal Limited, formerly Zomato Limited, covering business evolution, financial performance, acquisitions, diversification and shareholder value.",
    visual: "finance",
    technologies: [],
    details: {
      researchScope: "FY2021–FY2026, with relevant FY2027 updates.",
      centralQuestion: "Has Eternal turned expansion and diversification into sustainable profitability and long-term shareholder value?",
      capabilities: [
        { title: "Company evolution", description: "Examines the shift from restaurant discovery to food delivery and a diversified consumer-technology group." },
        { title: "Financial performance", description: "Analyses revenue growth, profitability, PAT and the impact of Blinkit's inventory-led model." },
        { title: "Segment analysis", description: "Compares food delivery, quick commerce, Hyperpure and District." },
        { title: "Funding and capital structure", description: "Studies the funding journey, IPO, equity dilution and acquisition financing." },
        { title: "Acquisitions and diversification", description: "Examines Blinkit and Paytm entertainment-ticketing acquisitions, their rationale and investment needs." },
        { title: "Business economics", description: "Reviews CAGR, PAT margins, adjusted EBITDA, operating cash flow, segment economics and capital allocation." },
        { title: "Strategic assessment", description: "Evaluates diversification, unit economics, working capital and financial sustainability." },
      ],
      methodology: [
        "Financial statement and ratio analysis",
        "Segment benchmarking",
        "Historical performance analysis",
        "Acquisition analysis",
        "Strategic and capital allocation assessment",
      ],
      technologyNote: "No specific software stack has been confirmed.",
    },
    links: {
      github: null,
      demo: null,
      caseStudy: "https://drive.google.com/file/d/1rA0i8C4hNZoZFN6lyEgdiFf34PmIQU-o/view?usp=sharing",
      documentation: null,
    },
  },
  {
    category: "Business, Finance & Strategy",
    name: "GenAI Industry Analysis — Indian Enterprises",
    description: "Industry research on Generative AI adoption across Indian BFSI, Retail and EdTech, identifying adoption patterns, technology gaps and market opportunities.",
    visual: "industry",
    technologies: [],
    details: {
      capabilities: [
        { title: "Enterprise research", description: "Analysed 35 Indian enterprises, 25 industry reports and 20 GenAI use cases across BFSI, Retail and EdTech." },
        { title: "Adoption and competition", description: "Examined adoption trends, technology gaps and competitive dynamics." },
        { title: "Root-cause analysis", description: "Used issue trees to structure adoption challenges and identify data infrastructure as a primary barrier." },
        { title: "Market assessment", description: "Assessed a reported $940 million TAM and projected 43% CAGR." },
        { title: "Strategic roadmap", description: "Developed a phased enterprise GenAI adoption roadmap." },
      ],
      methodology: [
        "Industry research",
        "Enterprise benchmarking",
        "Multi-source research synthesis",
        "Use-case and issue-tree analysis",
        "TAM assessment",
        "Strategic roadmap development",
      ],
      technologyNote: "Specific software stack has not been confirmed.",
    },
    links: {
      github: null,
      demo: null,
      caseStudy: "https://docs.google.com/document/d/14e5-Qki6NpttQL_-Wg8AQiGECKlAHkeX/edit?usp=sharing&ouid=107938190574526789749&rtpof=true&sd=true",
      documentation: null,
    },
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
  { category: "Consulting & Business Strategy", name: "McKinsey Forward (2025)", issuer: "McKinsey", url: null },
  { category: "Consulting & Business Strategy", name: "BCG Strategy Simulations — 2× Forage (2025)", issuer: "Boston Consulting Group", url: null },
  { category: "Consulting & Business Strategy", name: "BCG Digital Transformation Job Simulation (2026)", issuer: "Boston Consulting Group", url: null },
  { category: "Consulting & Business Strategy", name: "BCG Vantage – Client Focus (2026)", issuer: "Boston Consulting Group", url: null },
  { category: "Consulting & Business Strategy", name: "Career Essentials in Business Analysis — Microsoft & LinkedIn (2025)", issuer: "Microsoft & LinkedIn", url: null },
  { category: "Consulting & Business Strategy", name: "Business Analyst Program — Analyst Club (2025)", issuer: "Analyst Club", url: null },
  { category: "AI, Cloud & Technology", name: "Oracle OCI Foundations — Core, AI & Data Platforms", issuer: "Oracle", url: null },
  { category: "AI, Cloud & Technology", name: "Oracle OCI GenAI Professional", issuer: "Oracle", url: null },
  { category: "AI, Cloud & Technology", name: "Oracle Agentic AI Foundations — Ongoing", issuer: "Oracle", url: null },
  { category: "AI, Cloud & Technology", name: "Microsoft Azure AI-901: Azure AI Fundamentals — Ongoing", issuer: "Microsoft", url: null },
  { category: "AI, Cloud & Technology", name: "IBM watsonx Orchestrate (2025)", issuer: "IBM", url: null },
  { category: "AI, Cloud & Technology", name: "Ultimate Data Science Course — CodeWithHarry (2025)", issuer: "CodeWithHarry", url: null },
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
