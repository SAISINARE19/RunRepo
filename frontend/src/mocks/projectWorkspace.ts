export const sampleProjectWorkspace = {
  containerId: "c7a9f2d8e41b",
  baseImage: "node:20-alpine",
  network: "reporun-bridge",
  volume: "480 MB",
  runtime: "Next.js 15.1",
  uptime: "02h 14m 08s",
  networkIo: "1.8 MB/s",
} as const;

export const sampleExecutionHistory = [
  {
    build: "Build #14",
    branch: "main",
    commit: "b0f85a0",
    result: "Ready",
    duration: "18.8s",
    age: "2m ago",
    status: "success",
  },
  {
    build: "Build #13",
    branch: "main",
    commit: "9e41c12",
    result: "Ready",
    duration: "21.4s",
    age: "3h ago",
    status: "success",
  },
  {
    build: "Build #12",
    branch: "feat/auth",
    commit: "4a18d09",
    result: "Failed",
    duration: "Port 3000 in use",
    age: "1d ago",
    status: "error",
  },
] as const;
