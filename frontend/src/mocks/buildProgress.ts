export const sampleBuildProject = {
  name: "next-learn-dashboard",
  repository: "vercel/next-learn-dashboard",
  branch: "main",
  containerId: "c7a9f2d8",
  duration: "18.8s",
} as const;

export const sampleBuildSteps = [
  { label: "Cloning repository", duration: "1.4s" },
  { label: "Analyzing source files", duration: "0.6s" },
  { label: "Detecting framework (Next.js 15)", duration: "0.4s" },
  { label: "Reviewing security", duration: "1.1s" },
  { label: "Creating Docker environment", duration: "3.2s" },
  { label: "Installing dependencies (pnpm)", duration: "8.9s" },
  { label: "Configuring environment", duration: "0.3s" },
  { label: "Starting application", duration: "2.1s" },
  { label: "Checking application health (:3000)", duration: "0.8s" },
] as const;

export const sampleBuildLogs = [
  {
    timestamp: "00:14:01.102",
    category: "git",
    message: "Cloning https://github.com/vercel/next-learn-dashboard (main)...",
    tone: "info",
  },
  {
    timestamp: "00:14:02.498",
    category: "git",
    message: "Cloned 184 files in 1.39s",
    tone: "success",
  },
  {
    timestamp: "00:14:03.110",
    category: "detect",
    message: "Found package.json · Next.js 15.1.0 · pnpm 9.12.0",
    tone: "info",
  },
  {
    timestamp: "00:14:04.225",
    category: "security",
    message: "Notice: prisma@5.20.0 defines postinstall script (sandboxed)",
    tone: "warning",
  },
  {
    timestamp: "00:14:07.441",
    category: "docker",
    message: "Pulled node:20-alpine · Created container c7a9f2d8",
    tone: "info",
  },
  {
    timestamp: "00:14:16.312",
    category: "pnpm",
    message: "Packages: +142 installed in 8.87s",
    tone: "info",
  },
  {
    timestamp: "00:14:16.620",
    category: "env",
    message: "Injected 2 encrypted variables from local keychain",
    tone: "info",
  },
  {
    timestamp: "00:14:18.714",
    category: "next",
    message: "▲ Next.js 15.1.0 — Local: http://localhost:3000",
    tone: "success",
  },
  {
    timestamp: "00:14:19.504",
    category: "health",
    message: "GET / 200 OK (42ms) — Application ready",
    tone: "success",
  },
] as const;
