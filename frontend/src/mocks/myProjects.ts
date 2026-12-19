export type ProjectStatus = "Running" | "Stopped";

export interface MyProject {
  initials: string;
  name: string;
  repository: string;
  branch: string;
  description: string;
  framework: string;
  status: ProjectStatus;
  port: string;
  cpu: number;
  cpuLabel: string;
  memoryLabel: string;
  lastRun: string;
  lastRunMinutes: number;
}

export const sampleMyProjects: MyProject[] = [
  {
    initials: "NX",
    name: "next-learn-dashboard",
    repository: "vercel/next-learn-dashboard",
    branch: "main",
    description:
      "Full-stack Next.js 15 financial dashboard with PostgreSQL container.",
    framework: "Next.js",
    status: "Running",
    port: ":3000",
    cpu: 4.2,
    cpuLabel: "4.2%",
    memoryLabel: "412MB",
    lastRun: "2m ago",
    lastRunMinutes: 2,
  },
  {
    initials: "PY",
    name: "fastapi-rag-engine",
    repository: "langchain-ai/rag-starter",
    branch: "feat/pgvector",
    description:
      "Python 3.12 FastAPI retrieval-augmented generation API with pgvector.",
    framework: "Python / FastAPI",
    status: "Running",
    port: ":8000",
    cpu: 12.6,
    cpuLabel: "12.6%",
    memoryLabel: "1.2GB",
    lastRun: "18m ago",
    lastRunMinutes: 18,
  },
  {
    initials: "VT",
    name: "shadcn-ui-docs",
    repository: "shadcn-ui/ui",
    branch: "main",
    description:
      "Accessible React component documentation and Tailwind theme playground.",
    framework: "React / Vite",
    status: "Stopped",
    port: ":5173",
    cpu: 0,
    cpuLabel: "0%",
    memoryLabel: "0MB",
    lastRun: "3h ago",
    lastRunMinutes: 180,
  },
  {
    initials: "ND",
    name: "trpc-prisma-api",
    repository: "trpc/examples-next-prisma",
    branch: "main",
    description: "End-to-end typesafe Node.js API server with Prisma ORM.",
    framework: "Node.js",
    status: "Running",
    port: ":4000",
    cpu: 2.1,
    cpuLabel: "2.1%",
    memoryLabel: "290MB",
    lastRun: "1d ago",
    lastRunMinutes: 1440,
  },
];

export const projectFrameworks = [
  "Next.js",
  "Python / FastAPI",
  "React / Vite",
  "Node.js",
] as const;
