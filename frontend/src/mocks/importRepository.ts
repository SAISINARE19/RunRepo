export const sampleRepositoryUrl =
  "https://github.com/vercel/next-learn-dashboard";

export const recentRepositoryExamples = [
  {
    name: "langchain-ai/rag-starter",
    url: "https://github.com/langchain-ai/rag-starter",
  },
  {
    name: "shadcn-ui/ui",
    url: "https://github.com/shadcn-ui/ui",
  },
  {
    name: "trpc/examples-next-prisma",
    url: "https://github.com/trpc/examples-next-prisma",
  },
] as const;

export const sampleRepositoryAnalysis = {
  initials: "NX",
  name: "next-learn-dashboard",
  description:
    "Full-stack Next.js App Router financial dashboard with PostgreSQL & Auth",
  metadata: [
    { label: "Framework", value: "Next.js 15.1" },
    { label: "Language", value: "TypeScript 5.6" },
    { label: "Package Manager", value: "pnpm 9.12" },
    { label: "Runtime", value: "Node.js 20.18" },
    { label: "Dependencies", value: "142 packages" },
    { label: "Est. Disk Usage", value: "480 MB" },
  ],
  environmentVariables: [
    { name: "DATABASE_URL", required: true },
    { name: "AUTH_SECRET", required: true },
    { name: "AUTH_URL", required: false },
  ],
  lifecycleScript: {
    dependency: "prisma",
    script: "postinstall",
  },
} as const;

export const sampleExecutionPlan = {
  baseImage: "node:20-alpine",
  installCommand: "pnpm install --frozen-lockfile",
  startupCommand: "pnpm dev --port 3000",
  containerPort: "3000",
  memoryLimit: "2048 MB",
} as const;
