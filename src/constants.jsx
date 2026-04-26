import jayesafarisImg from "./assets/jayesafaris.png";
import edzetechImg from "./assets/campusiq-homepage.png";
import socialgrowAi from "./assets/socialgrow-landing.png";
import foundationImg from "./assets/foundation.png";

export const SKILLS = [
  { name: "React / Next.js", level: 71, category: "Frontend" },
  { name: "Django", level: 40, category: "Backend" },
  { name: "Node.js", level: 70, category: "Backend" },
  { name: "PostgreSQL", level: 40, category: "Database" },
  { name: "Tailwind CSS", level: 80, category: "Frontend" },
  { name: "Docker / K8s", level: 18, category: "DevOps" },
  { name: "GraphQL", level: 35, category: "API" },
  { name: "RAG & Web Scraping", level: 50, category: "Cloud" },
];

export const PROJECTS = [
  {
    id: 1,
    title: "Jaye Safaris",
    description:
      "A full-featured East Africa safari booking platform covering Kenya, Tanzania, Uganda & Zanzibar. Features curated tour packages with detailed itineraries, a custom inquiry system, and a premium conversion-focused design.",
    tags: ["React", "Tailwind CSS", "JavaScript", "Cloudflare"],
    color: "#f59e0b",
    year: "2026",
    image: jayesafarisImg,
    links: {
      demo: "https://jayesafaris-ltd.pages.dev/",
      github: "https://github.com/mainkhalid/jayesafaris-ltd",
    },
  },
  {
    id: 2,
    title: "CampusIQ Assistant(chatBot)",
    description:
      "An AI-powered university information system that combines Django, PostgreSQL and React with a Retrieval-Augmented Generation (RAG) chatbot. Includes a web crawler, vector embeddings, semantic search, and an admin AI dashboard for managing knowledge sources and analytics.",
    tags: ["React", "Django", "PostgreSQL", "RAG AI", "OpenRouter"],
    color: "#60efff",
    year: "2026",
    image: edzetechImg,
    links: {
      demo: "https://campusiq.pages.dev/",
      github: "https://github.com/mainkhalid/campusiq",
    },
  },
  {
    id: 3,
    title: "Imani Foundation",
    description:
      "A full-featured nonprofit web platform for Imani Foundation — an organisation providing shelter, education, and care for vulnerable children in Kenya. Features a real-time updates feed, donation flow, events & gallery management, impact statistics dashboard, and a multi-language toggle. Built to drive community engagement and donor conversions.",
    tags: ["React", "Tailwind CSS", "Cloudinary", "JavaScript"],
    color: "#f97316",
    year: "2025",
    image: foundationImg,
    links: {
      demo: "https://foundation-org.pages.dev/",
      github: "#",
    },
  },
  {
    id: 4,
    title: "socialGrow Ai",
    description:
      "An AI-powered social media management platform that enables automated content creation, scheduling, and multi-account management. Features include AI-generated captions, post optimization, analytics insights, and background job processing using Celery for handling scheduled tasks and scalable workloads.",
    tags: ["React Vite", "Python", "PostgreSQL", "OpenRouter", "Celery"],
    color: "#a78bfa",
    year: "2025",
    image: socialgrowAi,
    links: { demo: "#", github: "https://github.com/mainkhalid/socialgrow" },
  },
];

export const EXPERIENCES = [
  {
    id: 1,
    period: '2026 — Present',
    role: 'Full-Stack & AI Engineer',
    company: 'Independent / Open Source',
    description: [
      'Designed and deployed multiple full-stack production-ready applications using React (Vite), Node.js, Django, and PostgreSQL.',
      'Built Jaye Safaris, a scalable safari booking platform with dynamic content management, inquiry workflows, and optimized UI/UX for conversions.',
      'Architected and implemented CampusIQ, an AI-powered university assistant using Retrieval-Augmented Generation (RAG), semantic search, and vector embeddings.',
      'Integrated AI APIs (OpenRouter) with backend services to deliver contextual, real-time responses and intelligent automation.',
    ],
  },
  {
    id: 2,
    period: '2025 — Present',
    role: 'AI & Automation Systems Developer',
    company: 'SocialGrow AI',
    description: [
      'Developed a full-stack AI-powered social media management platform supporting multi-account integrations (Twitter, Instagram, Facebook).',
      'Implemented background task processing using Celery and Redis for scheduling, notifications, and AI content workflows.',
      'Built analytics and automation pipelines for content performance tracking and AI-assisted post generation.',
      'Designed modular backend architecture enabling scalability and asynchronous job execution.',
    ],
  },
  {
    id: 3,
    period: '2024 — 2025',
    role: 'Backend & API Engineer',
    company: 'Independent Projects',
    description: [
      'Built secure RESTful APIs using Node.js and Express with JWT authentication and role-based access control.',
      'Applied backend security best practices including rate limiting, XSS protection, Mongo sanitization, and HTTP header hardening.',
      'Implemented email services, PDF generation, and file handling using Nodemailer and PDFKit.',
      'Worked with both PostgreSQL and MongoDB, designing efficient schemas and query optimization strategies.',
    ],
  },
  {
    id: 4,
    period: '2024',
    role: 'Systems & Software Developer',
    company: 'Academic / Personal Projects',
    description: [
      'Developed distributed-system-oriented applications and explored system design concepts including scalability and modular architecture.',
      'Worked with virtualization tools (VirtualBox, Kali Linux) for system testing, networking, and security experimentation.',
      'Practiced modern development workflows including Git version control, environment management, and CI-ready project structuring.',
    ],
  },
];