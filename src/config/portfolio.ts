export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  icon:
    | "code"
    | "layout"
    | "server"
    | "database"
    | "brain"
    | "cloud"
    | "wrench";
  items: string[];
}

export interface ExperienceItem {
  company: string;
  role: string;
  period: string;
  type: string;
  highlights: string[];
  stack: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  description: string;
  longDescription: string;
  highlights: string[];
  tech: string[];
  demoUrl: string;
  githubUrl: string;
  accent: "blue" | "cyan" | "indigo";
  previewType: "finwise" | "fraud" | "busx";
}

export interface ServiceItem {
  title: string;
  description: string;
  icon: "layers" | "monitor" | "briefcase" | "sparkles" | "plug" | "cloudCog";
  deliverables: string[];
}

export interface CertificationItem {
  title: string;
  issuer: string;
  year: string;
}

export const siteConfig = {
  name: "Suhas C",
  title: "Suhas C | Full Stack Developer, AI/ML & Salesforce Developer",
  description:
    "Personal portfolio of Suhas C — Full Stack Developer, AI/ML Enthusiast, Cloud Enthusiast, Java Programmer, and Salesforce Developer building scalable web applications and intelligent digital experiences.",
  email: "suhasmohan2404@gmail.com",
  location: "Chennai, India",
  availability: "Open for Freelance & Full-Stack Roles",
  resumeUrl:
    process.env.NEXT_PUBLIC_RESUME_URL?.trim() || "/Suhas_C_Resume.pdf",
  social: {
    github:
      process.env.NEXT_PUBLIC_GITHUB_URL?.trim() ||
      "https://github.com/suhas2428",
    linkedin:
      process.env.NEXT_PUBLIC_LINKEDIN_URL?.trim() ||
      "https://www.linkedin.com/in/suhas-c-692791269/",
  },
  contactEndpoint:
    process.env.NEXT_PUBLIC_CONTACT_ENDPOINT?.trim() || "/api/contact",
  externalContactEndpoint:
    process.env.NEXT_PUBLIC_CONTACT_ENDPOINT?.trim() || "",
} as const;

export const heroData = {
  intro: "HELLO, I'M SUHAS C",
  headline: "Building Digital Experiences That Make an Impact.",
  subheadline:
    "I'm a Full Stack Developer and AI enthusiast passionate about building modern web applications, intelligent solutions, and scalable digital experiences.",
  badges: [
    "Full Stack Developer",
    "AI/ML Enthusiast",
    "Salesforce Developer",
    "Java Programmer",
  ],
  portraitSrc: "/images/suhas-portrait-cutout.png",
  portraitAlt: "Suhas C wearing a navy-blue suit coat and white shirt",
} as const;

export const aboutData = {
  heading: "A Little About Me",
  paragraphs: [
    "I'm Suhas C, an Information Technology student at Chennai Institute of Technology with a passion for full-stack development, artificial intelligence, and emerging technologies.",
    "I enjoy transforming ideas into practical digital products by combining frontend design, backend development, databases, and intelligent technologies.",
    "I continuously improve my skills through real-world projects, internships, technical certifications, and competitive programming.",
  ],
  stats: [
    { value: "300+", label: "LeetCode Problems" },
    { value: "200+", label: "CodeChef Problems" },
    { value: "70+", label: "Salesforce Trailhead Badges" },
    { value: "8.49", label: "CGPA" },
  ],
} as const;

export const skillCategories: SkillCategory[] = [
  {
    id: "languages",
    title: "Programming Languages",
    subtitle: "Core algorithms, OOP & scripting",
    icon: "code",
    items: ["Java", "Python", "C", "JavaScript"],
  },
  {
    id: "frontend",
    title: "Frontend",
    subtitle: "Interactive, responsive interfaces",
    icon: "layout",
    items: ["HTML", "CSS", "React.js"],
  },
  {
    id: "backend",
    title: "Backend",
    subtitle: "Scalable APIs & server logic",
    icon: "server",
    items: ["Node.js", "Express.js", "REST APIs"],
  },
  {
    id: "databases",
    title: "Databases",
    subtitle: "Relational & document storage",
    icon: "database",
    items: ["MySQL", "MongoDB"],
  },
  {
    id: "ai-ml",
    title: "AI / Machine Learning",
    subtitle: "Predictive models & LLM workflows",
    icon: "brain",
    items: [
      "Machine Learning",
      "Deep Learning",
      "LLM",
      "Scikit-learn",
      "TensorFlow",
      "Pandas",
      "NumPy",
    ],
  },
  {
    id: "cloud-crm",
    title: "Cloud & CRM",
    subtitle: "Cloud infrastructure & enterprise CRM",
    icon: "cloud",
    items: ["AWS", "Salesforce"],
  },
  {
    id: "tools",
    title: "Tools",
    subtitle: "Version control, API testing & notebooks",
    icon: "wrench",
    items: ["Git", "GitHub", "VS Code", "Postman", "Jupyter Notebook"],
  },
];

export const experiences: ExperienceItem[] = [
  {
    company: "Numa Soft",
    role: "Full Stack Development Intern",
    period: "November 2025 – December 2025",
    type: "Internship",
    highlights: [
      "Worked as a frontend and backend developer.",
      "Implemented application features and fixed bugs.",
      "Gained practical experience with the MERN stack.",
      "Worked with React.js, Node.js, Express.js, and SQL.",
    ],
    stack: ["React.js", "Node.js", "Express.js", "SQL", "MERN Stack"],
  },
  {
    company: "Titan Company Limited",
    role: "Industrial Training",
    period: "May 2024 – June 2024",
    type: "Industrial Training",
    highlights: [
      "Attended industry-oriented training sessions.",
      "Learned enterprise systems and quality assurance processes.",
      "Explored how technology supports large-scale business operations.",
    ],
    stack: ["Enterprise Systems", "Quality Assurance", "Operations Tech"],
  },
];

export const projects: ProjectItem[] = [
  {
    id: "finwise-ai",
    title: "FinWise AI",
    subtitle: "AI-Powered Expense Tracker",
    category: "Full Stack & AI",
    description:
      "A full-stack intelligent expense management system with secure authentication, real-time expense tracking, AI-powered expense categorization, predictive analytics, and smart budget insights.",
    longDescription:
      "FinWise AI combines a responsive React frontend with a Node.js/Express and SQL backend alongside machine learning models that automatically classify transactions, detect spending trends, and forecast upcoming monthly budgets.",
    highlights: [
      "Secure user authentication and real-time expense ledger",
      "Automated AI-based expense categorization",
      "Predictive spending analytics and smart budget insights",
    ],
    tech: [
      "React.js",
      "Node.js",
      "Express.js",
      "SQL",
      "JavaScript",
      "Machine Learning",
    ],
    demoUrl: process.env.NEXT_PUBLIC_FINWISE_DEMO_URL?.trim() || "",
    githubUrl: process.env.NEXT_PUBLIC_FINWISE_GITHUB_URL?.trim() || "",
    accent: "blue",
    previewType: "finwise",
  },
  {
    id: "credit-card-fraud-detection",
    title: "Credit Card Fraud Detection",
    subtitle: "Real-Time Anomaly Detection System",
    category: "Machine Learning",
    description:
      "A machine learning-based fraud detection system using anomaly detection techniques, achieving 98%+ accuracy, with real-time alerts and fraud reporting.",
    longDescription:
      "Built in Python with Scikit-learn and served via Flask with MongoDB persistence, this system evaluates incoming card transactions for anomalous patterns and triggers instant web-based alerts and diagnostic fraud reports.",
    highlights: [
      "98%+ classification accuracy via anomaly detection models",
      "Real-time alert mechanism for suspicious transactions",
      "Web dashboard for instant fraud reporting and review",
    ],
    tech: ["Python", "Scikit-learn", "Flask", "HTML", "CSS", "MongoDB"],
    demoUrl: process.env.NEXT_PUBLIC_FRAUD_DEMO_URL?.trim() || "",
    githubUrl: process.env.NEXT_PUBLIC_FRAUD_GITHUB_URL?.trim() || "",
    accent: "cyan",
    previewType: "fraud",
  },
  {
    id: "busx-ai",
    title: "BusX AI",
    subtitle: "Voice-Assisted Bus Booking System",
    category: "Accessibility & Full Stack",
    description:
      "An AI-powered voice-assisted bus booking platform designed to help visually impaired users search routes, select buses, and book tickets using voice commands.",
    longDescription:
      "BusX AI integrates browser Speech Recognition APIs with a React, Node.js, Express, and SQL booking pipeline to deliver hands-free, voice-guided route search, seat selection, and end-to-end ticket confirmation.",
    highlights: [
      "Hands-free voice-guided route search and ticket booking",
      "Accessibility-first conversational flow for visually impaired users",
      "Full-stack SQL persistence with Express REST endpoints",
    ],
    tech: [
      "React.js",
      "Node.js",
      "Express.js",
      "SQL",
      "JavaScript",
      "Speech Recognition APIs",
    ],
    demoUrl: process.env.NEXT_PUBLIC_BUSX_DEMO_URL?.trim() || "",
    githubUrl: process.env.NEXT_PUBLIC_BUSX_GITHUB_URL?.trim() || "",
    accent: "indigo",
    previewType: "busx",
  },
];

export const services: ServiceItem[] = [
  {
    title: "Full Stack Web Development",
    description:
      "End-to-end web applications engineered with React, Node.js, Express, and relational or NoSQL databases for speed and reliability.",
    icon: "layers",
    deliverables: ["Frontend & Backend", "Database Architecture", "Auth & Security"],
  },
  {
    title: "Responsive Website Development",
    description:
      "Pixel-sharp, fast-loading websites crafted for desktop, tablet, and mobile with clean typography, accessibility, and SEO foundations.",
    icon: "monitor",
    deliverables: ["Mobile-First UI", "SEO Structure", "Performance Tuning"],
  },
  {
    title: "Business Web Applications",
    description:
      "Custom internal dashboards, client portals, and workflow tools tailored to streamline day-to-day business operations.",
    icon: "briefcase",
    deliverables: ["Admin Dashboards", "Role-Based Access", "Reporting Views"],
  },
  {
    title: "AI & Machine Learning Integration",
    description:
      "Practical AI capabilities—from predictive analytics and anomaly detection to LLM-powered features—integrated directly into your product.",
    icon: "sparkles",
    deliverables: ["Predictive Models", "LLM Integrations", "Data Pipelines"],
  },
  {
    title: "API Development and Integration",
    description:
      "Clean, well-documented RESTful APIs and third-party service integrations connecting payments, databases, and external platforms.",
    icon: "plug",
    deliverables: ["RESTful Endpoints", "Validation & Error Handling", "Third-Party Sync"],
  },
  {
    title: "Salesforce / CRM Development",
    description:
      "CRM customization, automation workflows, and Agentforce-aligned Salesforce solutions designed to improve customer operations.",
    icon: "cloudCog",
    deliverables: ["CRM Workflows", "Admin & Dev Setup", "Process Automation"],
  },
];

export const certifications: CertificationItem[] = [
  {
    title: "Introduction to Modern AI",
    issuer: "IDEATHON",
    year: "2026",
  },
  {
    title: "Introduction to Data Science",
    issuer: "IDEATHON",
    year: "2026",
  },
  {
    title: "Introduction to Networks",
    issuer: "Cisco",
    year: "2024",
  },
  {
    title: "Python Essentials 1",
    issuer: "IDEATHON",
    year: "2026",
  },
  {
    title: "Agentforce Certificate",
    issuer: "Salesforce",
    year: "2025",
  },
  {
    title: "Introduction to Internet of Things",
    issuer: "NPTEL",
    year: "2025",
  },
  {
    title: "Relational to Document Model",
    issuer: "MongoDB",
    year: "2025",
  },
  {
    title: "Web Development Bootcamp",
    issuer: "Udemy",
    year: "2025",
  },
];

export const achievements: string[] = [
  "Completed 300+ LeetCode problems.",
  "Solved 200+ CodeChef problems.",
  "Completed 70,000+ Salesforce Trailhead points.",
  "Earned 70 Salesforce Trailhead badges.",
  "Completed a Data Structures course on Coursera.",
];

export const education = {
  institution: "Chennai Institute of Technology",
  degree: "Bachelor of Technology – Information Technology",
  period: "2023 – 2027",
  cgpa: "8.49",
} as const;
