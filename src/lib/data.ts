/**
 * Single source of truth for portfolio content.
 * Only facts supplied by Muhammad Saim live here — nothing invented.
 */

export const profile = {
  name: "Muhammad Saim",
  title: "Software Developer | Web & AI Solutions",
  intro:
    "I'm a software developer passionate about building modern web applications and AI-powered solutions. I enjoy turning ideas into practical digital experiences through clean development and creative problem-solving.",
  education: {
    school: "The University of Faisalabad",
    short: "TUF",
    degree: "Bachelor of Science in Computer Science",
    graduation: "2029",
  },
} as const;

export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Work", href: "#work" },
  { label: "Education", href: "#education" },
  { label: "Connect", href: "#connect" },
] as const;

export type SkillGroup = {
  id: "web" | "ai";
  title: string;
  kicker: string;
  items: { name: string; layer: string }[];
};

export const skillGroups: SkillGroup[] = [
  {
    id: "web",
    title: "Web Development",
    kicker: "Interfaces, servers and data",
    items: [
      { name: "HTML", layer: "Structure" },
      { name: "CSS", layer: "Styling" },
      { name: "JavaScript", layer: "Language" },
      { name: "React.js", layer: "Front-end" },
      { name: "Node.js", layer: "Runtime" },
      { name: "Express.js", layer: "Back-end" },
      { name: "MongoDB", layer: "Database" },
    ],
  },
  {
    id: "ai",
    title: "AI Development",
    kicker: "Models, retrieval and automation",
    items: [
      { name: "AI Chatbot Development", layer: "Interface" },
      { name: "n8n", layer: "Automation" },
      { name: "Retrieval-Augmented Generation (RAG)", layer: "Technique" },
      { name: "ChromaDB", layer: "Vector store" },
      { name: "LLM API Integration", layer: "Models" },
    ],
  },
];

export const marqueeWords = [
  "Web Applications",
  "AI Chatbots",
  "React.js",
  "RAG",
  "Node.js",
  "LLM Integration",
  "Express.js",
  "ChromaDB",
  "MongoDB",
  "n8n Automation",
];

export type Project = {
  id: "news-cms" | "tuf-gpt" | "aura-store";
  index: string;
  title: string;
  category: string;
  description: string;
  tags: string[];
  liveUrl?: string;
};

export const projects: Project[] = [
  {
    id: "news-cms",
    index: "01",
    title: "News Channel CMS",
    category: "Web Development",
    description:
      "A content management system developed for a news channel — a web development project built around the needs of a publishing team.",
    tags: ["Web Development", "CMS"],
  },
  {
    id: "tuf-gpt",
    index: "02",
    title: "TUF GPT",
    category: "AI · Backend · Retrieval",
    description:
      "An AI-powered university assistant designed around The University of Faisalabad. It uses information from the university's official website as its knowledge base, pairing a Python backend with retrieval-based information access.",
    tags: [
      "Python",
      "FastAPI",
      "Streamlit",
      "Groq API",
      "ChromaDB",
      "Sentence Transformers",
      "RAG",
    ],
    liveUrl: "https://tuf-gpt.streamlit.app/",
  },
  {
    id: "aura-store",
    index: "03",
    title: "Aura Store",
    category: "E-commerce · Live",
    description:
      "A live e-commerce website, deployed and open to visit right now.",
    tags: ["E-commerce", "Live on Vercel"],
    liveUrl: "https://aura-store-ecommerce.vercel.app/",
  },
];

export const certification = {
  name: "Google AI Professional Certificate",
  issuer: "Google",
} as const;

export const socials = [
  {
    id: "github",
    label: "GitHub",
    handle: "SaimZulfiqar-Dev",
    href: "https://github.com/SaimZulfiqar-Dev",
    external: true,
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    handle: "muhammad-saim",
    href: "https://www.linkedin.com/in/muhammad-saim-84363542b/",
    external: true,
  },
  {
    id: "instagram",
    label: "Instagram",
    handle: "@muhammad_saim_z",
    href: "https://www.instagram.com/muhammad_saim_z/",
    external: true,
  },
  {
    id: "email",
    label: "Email",
    handle: "saimzulfiqar.dev@gmail.com",
    href: "mailto:saimzulfiqar.dev@gmail.com",
    external: false,
  },
] as const;