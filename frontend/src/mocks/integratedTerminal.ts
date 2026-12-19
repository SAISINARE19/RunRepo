export type TerminalLogTone = "success" | "info" | "warning" | "error";
export type TerminalLogStream = "runtime" | "build";

export interface TerminalLogEntry {
  timestamp: string;
  category: string;
  message: string;
  tone: TerminalLogTone;
  stream: TerminalLogStream;
}

export interface TerminalSession {
  id: string;
  label: string;
  projectName: string;
  containerId: string;
  entries: TerminalLogEntry[];
}

export const terminalProjects = [
  {
    name: "next-learn-dashboard",
    containerId: "c7a9f2d8",
  },
  {
    name: "fastapi-rag-engine",
    containerId: "a4b2c1e9",
  },
  {
    name: "trpc-prisma-api",
    containerId: "f9d1e3a0",
  },
] as const;

export const sampleTerminalSessions: TerminalSession[] = [
  {
    id: "shell",
    label: "shell: c7a9f2d8",
    projectName: "next-learn-dashboard",
    containerId: "c7a9f2d8",
    entries: [
      {
        timestamp: "00:14:18.714",
        category: "next",
        message: "▲ Next.js 15.1.0 (Turbopack) — Local: http://localhost:3000",
        tone: "success",
        stream: "runtime",
      },
      {
        timestamp: "00:14:19.504",
        category: "ready",
        message: "Compiled /dashboard in 312ms (418 modules)",
        tone: "success",
        stream: "runtime",
      },
      {
        timestamp: "00:15:02.118",
        category: "http",
        message: "GET /api/invoices 200 in 24ms",
        tone: "info",
        stream: "runtime",
      },
      {
        timestamp: "00:15:44.890",
        category: "warn",
        message: 'Slow query detected on table "invoices" (148ms)',
        tone: "warning",
        stream: "runtime",
      },
      {
        timestamp: "00:16:12.004",
        category: "http",
        message: "POST /api/auth/session 200 in 11ms",
        tone: "info",
        stream: "runtime",
      },
      {
        timestamp: "00:16:40.421",
        category: "error",
        message: "ECONNREFUSED 127.0.0.1:5432 — retrying PostgreSQL pool (1/3)",
        tone: "error",
        stream: "runtime",
      },
      {
        timestamp: "00:16:41.912",
        category: "db",
        message: "PostgreSQL connection restored on container pg-local:5432",
        tone: "success",
        stream: "runtime",
      },
    ],
  },
  {
    id: "build-output",
    label: "build-output",
    projectName: "next-learn-dashboard",
    containerId: "c7a9f2d8",
    entries: [
      {
        timestamp: "00:14:01.102",
        category: "git",
        message:
          "Cloning https://github.com/vercel/next-learn-dashboard (main)...",
        tone: "info",
        stream: "build",
      },
      {
        timestamp: "00:14:02.498",
        category: "git",
        message: "Cloned 184 files in 1.39s",
        tone: "success",
        stream: "build",
      },
      {
        timestamp: "00:14:03.110",
        category: "detect",
        message: "Found package.json · Next.js 15.1.0 · pnpm 9.12.0",
        tone: "info",
        stream: "build",
      },
      {
        timestamp: "00:14:04.225",
        category: "security",
        message: "Notice: prisma@5.20.0 defines postinstall script (sandboxed)",
        tone: "warning",
        stream: "build",
      },
      {
        timestamp: "00:14:07.441",
        category: "docker",
        message: "Pulled node:20-alpine · Created container c7a9f2d8",
        tone: "info",
        stream: "build",
      },
      {
        timestamp: "00:14:16.312",
        category: "pnpm",
        message: "Packages: +142 installed in 8.87s",
        tone: "success",
        stream: "build",
      },
      {
        timestamp: "00:14:19.504",
        category: "health",
        message: "GET / 200 OK (42ms) — Application ready",
        tone: "success",
        stream: "build",
      },
    ],
  },
  {
    id: "fastapi-rag",
    label: "fastapi-rag",
    projectName: "fastapi-rag-engine",
    containerId: "a4b2c1e9",
    entries: [
      {
        timestamp: "00:18:04.331",
        category: "uvicorn",
        message: "Uvicorn running on http://0.0.0.0:8000",
        tone: "success",
        stream: "runtime",
      },
      {
        timestamp: "00:18:05.009",
        category: "ready",
        message: "Application startup complete",
        tone: "success",
        stream: "runtime",
      },
      {
        timestamp: "00:18:22.107",
        category: "http",
        message: "GET /health 200 OK in 8ms",
        tone: "info",
        stream: "runtime",
      },
      {
        timestamp: "00:19:14.885",
        category: "warn",
        message: "Vector index warm-up is taking longer than expected",
        tone: "warning",
        stream: "runtime",
      },
    ],
  },
];
