export interface RunningProject {
  name: string;
  containerId: string;
  framework: string;
  cpu: string;
  memory: string;
  port: string;
  uptime: string;
  status: "Healthy";
}

export const runningProjectMetrics = [
  { label: "Running Projects", value: "4" },
  { label: "Active Containers", value: "6" },
  { label: "Total CPU", value: "24.8%" },
  { label: "Total Memory", value: "6.4 / 16 GB" },
  { label: "Disk Consumption", value: "18.2 GB" },
  { label: "Network Activity", value: "3.4 MB/s" },
] as const;

export const sampleRunningProjects: RunningProject[] = [
  {
    name: "next-learn-dashboard",
    containerId: "c7a9f2d8",
    framework: "Next.js 15",
    cpu: "4.2%",
    memory: "412 MB",
    port: ":3000",
    uptime: "02h 14m",
    status: "Healthy",
  },
  {
    name: "fastapi-rag-engine",
    containerId: "a4b2c1e9",
    framework: "FastAPI",
    cpu: "12.6%",
    memory: "1.2 GB",
    port: ":8000",
    uptime: "01h 48m",
    status: "Healthy",
  },
  {
    name: "trpc-prisma-api",
    containerId: "f9d1e3a0",
    framework: "Node.js 20",
    cpu: "2.1%",
    memory: "290 MB",
    port: ":4000",
    uptime: "14h 05m",
    status: "Healthy",
  },
];
