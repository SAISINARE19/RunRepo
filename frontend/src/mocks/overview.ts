export const sampleRepositoryUrl =
  "https://github.com/vercel/next-learn-dashboard";

export const sampleMetrics = [
  { label: "Total Projects", value: "14", icon: "projects" },
  { label: "Running", value: "4", icon: "running" },
  { label: "Containers", value: "6", icon: "containers" },
  { label: "CPU Usage", value: "24.8%", icon: "cpu" },
  { label: "Memory", value: "6.4 / 16 GB", icon: "memory" },
  { label: "Disk Usage", value: "18.2 GB", icon: "disk" },
] as const;

export const sampleProjects = [
  {
    initials: "NX",
    name: "nextjs-commerce",
    status: "Running",
    repository: "vercel/commerce",
    branch: "main",
    updated: "2m ago",
    port: ":3000",
  },
  {
    initials: "PY",
    name: "fastapi-rag-engine",
    status: "Running",
    repository: "langchain-ai/rag-starter",
    branch: "feat/pgvector",
    updated: "18m ago",
    port: ":8000",
  },
  {
    initials: "VT",
    name: "shadcn-ui-docs",
    status: "Stopped",
    repository: "shadcn-ui/ui",
    branch: "main",
    updated: "3h ago",
    port: ":5173",
  },
  {
    initials: "ND",
    name: "trpc-prisma-api",
    status: "Running",
    repository: "trpc/examples-next-prisma",
    branch: "main",
    updated: "1d ago",
    port: ":4000",
  },
] as const;

export const sampleActivities = [
  {
    color: "success",
    summary: "Started nextjs-commerce on :3000",
    time: "2 minutes ago",
  },
  {
    color: "secondary",
    summary: "AI Auto Fix patched uvicorn port binding",
    time: "19 minutes ago",
  },
  {
    color: "primary",
    summary: "Security scan passed for trpc-prisma-api",
    time: "1 day ago",
  },
] as const;

export const sampleCommands = [
  "Import Repository",
  "My Projects",
  "Open Terminal",
  "Analyze Errors with AI Auto Fix",
  "Switch Theme (Light / Dark)",
  "Clean Unused Containers",
] as const;
