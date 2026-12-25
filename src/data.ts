export const profile = {
  name: "Muhammad Alif Gunadi",
  role: "Backend-focused Fullstack Developer",
  tagline:
    "I build warehouse, supply chain, and industrial IoT systems end to end, with a focus on the backend: fast queries, reliable data, and real-time services.",
  location: "Jakarta, Indonesia",
  email: "alifgunadi1303@gmail.com",
  resume: "/Muhammad-Alif-Gunadi-CV.pdf",
  github: "https://github.com/alifgunadi",
  linkedin: "https://www.linkedin.com/in/muhammad-alif-gunadi-276154266/",
};

export const about = [
  "I'm a backend-focused fullstack developer at Ravelware Technology Indonesia, where I've spent the last 3+ years building warehouse, supply chain, and industrial IoT systems in Node.js, from requirements to production support.",
  "I care most about the parts users never see but always feel: a report that loads in 2 seconds instead of 200, stock that never gets counted twice, and production issues traced down to the layer where they start.",
  "I didn't start in software. I studied Environmental Engineering at Itenas Bandung, switched to web development through a full-stack bootcamp in early 2023, and joined Ravelware that August.",
  "Lately I've been building AI-assisted workflows, including a multi-agent Claude Code setup connected to Jira that covers ticket intake, plan approval, and parallel review.",
];

export const stats = [
  { value: "200s → 2s", label: "SCM report endpoint, 99% faster" },
  { value: "3+ years", label: "Warehouse, supply chain & industrial IoT systems" },
  { value: "8 roles", label: "Role-based stock adjustment approvals" },
];

export type Experience = {
  period: string;
  title: string;
  org: string;
  description: string;
  highlights?: string[];
  tags: string[];
};

export const experience: Experience[] = [
  {
    period: "Aug 2023 — Present",
    title: "Fullstack Developer",
    org: "Ravelware Technology Indonesia",
    description:
      "Build and support enterprise web applications for warehouse, supply chain, and industrial IoT, with most of the work in the backend.",
    highlights: [
      "Cut a critical SCM report from 200s to 2s by removing N+1 queries, moving aggregations into SQL, and adding composite indexes validated with EXPLAIN.",
      "Delivered end-to-end features in React, Node.js, and PostgreSQL, with JWT/OAuth 2.0 authentication and Jest/Postman tests.",
      "Moved resource-intensive tasks to the background with Kafka producer/consumer workflows.",
      "Built a centralized real-time notification service for multiple applications, covering email and non-email notifications.",
      "Built MQTT and WebSocket monitoring for PLC status, RFID events, forklift movement, and zones.",
      "Built role-based stock adjustment approvals for 8 business roles in a warehouse system.",
      "Set up Jenkins CI/CD on Linux VPS for Node.js and Bun services, with Winston and ELK Stack for logging and monitoring.",
    ],
    tags: ["Node.js", "React", "PostgreSQL", "MySQL", "Kafka", "MQTT", "WebSocket", "Jenkins", "ELK Stack"],
  },
  {
    period: "Jul — Sep 2024",
    title: "Product Manager (additional role)",
    org: "Ravelware Technology Indonesia",
    description:
      "Served as Product Manager for the Connectivity Management Platform, coordinating engineering, design, and operations teams. Every milestone was delivered on or ahead of schedule.",
    tags: ["Delivery", "Jira", "Cross-team coordination"],
  },
  {
    period: "Jan — Apr 2023",
    title: "MERN Full-Stack Bootcamp",
    org: "Eduwork.id",
    description: "Built a full-stack e-commerce app with React, Express, and MongoDB.",
    tags: ["React", "Express", "MongoDB"],
  },
  {
    period: "2015 — 2022",
    title: "B.Eng. Environmental Engineering",
    org: "Institut Teknologi Nasional Bandung",
    description: "",
    tags: [],
  },
];

export type Project = {
  name: string;
  description: string;
  tags: string[];
  flow: string[];
  note?: string;
  links?: { label: string; href: string }[];
};

export const projects: Project[] = [
  {
    name: "SCM Platform — report performance",
    description:
      "Backend services for an enterprise supply chain platform, covering reporting, business workflows, and integration with the client's existing APIs. Cut a critical reporting endpoint from 200s to 2s on hundreds of thousands of rows.",
    tags: ["Node.js", "Sequelize", "PostgreSQL"],
    flow: ["Client API", "Node.js service", "SQL aggregation", "Indexed PostgreSQL"],
    note: "Client project",
  },
  {
    name: "RFID Warehouse Management System",
    description:
      "Full-stack warehouse workflows from inbound to stock opname and outbound. Idempotent scans, row-level locking, and atomic finalization prevent duplicate stock.",
    tags: ["React", "Node.js", "Express", "Sequelize", "MySQL", "PostgreSQL", "RFID"],
    flow: ["RFID reader", "Express API", "MySQL + PostgreSQL", "React app"],
    note: "Client project",
  },
  {
    name: "Warehouse System with Accounting Integration",
    description:
      "A separate warehouse system that syncs with accounting software. Built most of the backend and consolidated retry, token, and payload handling into a shared core.",
    tags: ["Node.js", "Express", "Sequelize", "PostgreSQL"],
    flow: ["Express API", "PostgreSQL", "Shared sync core", "Accounting software"],
    note: "Client project",
  },
  {
    name: "Digital Checksheet System",
    description:
      "Web app for factory checksheets and approvals. Migrated its SQL Server schema to PostgreSQL (11 tables, 4 views), moved images to object storage, and added role-checked, idempotent approvals.",
    tags: ["Laravel 12", "Blade", "PostgreSQL"],
    flow: ["Blade web app", "Laravel 12", "PostgreSQL + object storage"],
    note: "Client project",
  },
  {
    name: "Flow Meter Integration",
    description:
      "Service that reads flow meter transactions, stores them locally when the cloud is offline, and resends them automatically.",
    tags: ["Node.js", "Express", "Sequelize"],
    flow: ["Flow meter", "Node.js service", "Local storage", "Cloud"],
    note: "Client project",
  },
  {
    name: "Industrial & Server Monitoring",
    description:
      "Backend services for real-time monitoring over MQTT and WebSocket: PLC status, RFID events, forklift movement, and zones.",
    tags: ["Node.js", "MQTT", "InfluxDB", "Socket.IO"],
    flow: ["PLC / RFID", "MQTT", "Node.js", "InfluxDB", "Live dashboard"],
    note: "Client project",
  },
  {
    name: "Personal Finance App",
    description:
      "Full-stack money tracker with role-based auth, transaction and category management, a spending dashboard, receipt scanning via Gemini Vision, and bank statement PDF import.",
    tags: ["React", "TypeScript", "TanStack Query", "Prisma", "Zod", "PostgreSQL"],
    flow: ["React", "Express + Zod", "Prisma", "PostgreSQL"],
    links: [{ label: "Live demo", href: "https://financial-mvp-lac.vercel.app/" }],
  },
];

export const skills: { group: string; items: string[] }[] = [
  { group: "Languages", items: ["JavaScript", "TypeScript", "PHP", "SQL"] },
  { group: "Backend", items: ["Node.js", "Bun", "Express", "Elysia", "Laravel", "Zod"] },
  { group: "Data", items: ["PostgreSQL", "MySQL", "SQL Server", "InfluxDB", "Prisma", "Sequelize", "Drizzle"] },
  { group: "Messaging", items: ["Kafka", "MQTT", "WebSocket", "Socket.IO", "SSE"] },
  { group: "DevOps", items: ["Jenkins", "Docker", "Nginx", "Linux VPS", "PM2", "Git", "Winston", "ELK Stack"] },
  { group: "Frontend", items: ["React", "TanStack Query", "Tailwind CSS", "Ant Design", "Bootstrap"] },
  { group: "Testing & Security", items: ["Jest", "Postman", "JWT", "OAuth 2.0"] },
  { group: "AI & Collaboration", items: ["Claude Code (subagents, MCP, hooks)", "Jira", "GitHub"] },
  { group: "Also worked with", items: ["Java (Spring Boot)", "Python (Flask)", "SvelteKit", "MongoDB"] },
  { group: "Spoken languages", items: ["Indonesian (native)", "English (intermediate)"] },
];

export type ArchiveItem = {
  year: string;
  name: string;
  madeAt: string;
  tags: string[];
  href?: string;
};

export const archive: ArchiveItem[] = [
  { year: "Recent", name: "Personal Finance App", madeAt: "Personal", tags: ["React", "TypeScript", "Prisma", "PostgreSQL"], href: "https://financial-mvp-lac.vercel.app/" },
  { year: "Recent", name: "AI-Assisted Development Workflow", madeAt: "Personal", tags: ["Claude Code", "MCP", "Jira"] },
  { year: "2023 —", name: "RFID Warehouse Management System", madeAt: "Ravelware", tags: ["React", "Node.js", "MySQL", "PostgreSQL", "RFID"] },
  { year: "2023 —", name: "Warehouse System with Accounting Integration", madeAt: "Ravelware", tags: ["Node.js", "Express", "PostgreSQL"] },
  { year: "2023 —", name: "SCM Platform", madeAt: "Ravelware", tags: ["Node.js", "Sequelize", "PostgreSQL"] },
  { year: "2023 —", name: "Flow Meter Integration", madeAt: "Ravelware", tags: ["Node.js", "Express", "Sequelize"] },
  { year: "2023 —", name: "Server Monitoring System", madeAt: "Ravelware", tags: ["Express", "InfluxDB", "MQTT", "Socket.IO"] },
  { year: "2023 —", name: "Digital Checksheet System", madeAt: "Ravelware", tags: ["Laravel 12", "Blade", "PostgreSQL"] },
  { year: "2023", name: "E-commerce (MERN)", madeAt: "Eduwork bootcamp", tags: ["React", "Express", "MongoDB"], href: "https://github.com/alifgunadi/MERN" },
  { year: "2023", name: "Discord AI chat bot", madeAt: "Personal", tags: ["Node.js", "Discord", "AI"], href: "https://github.com/alifgunadi/v14" },
  { year: "2023", name: "React front-end", madeAt: "Eduwork bootcamp", tags: ["React"], href: "https://github.com/alifgunadi/frontend-react" },
];
