export type StorageTab = "active" | "stopped" | "images" | "build-cache";

export interface StorageResource {
  id: string;
  name: string;
  subtitle: string;
  status: string;
  usage: string;
  size: string;
  action: string;
  details: { label: string; value: string }[];
}

export const storageTabs: {
  id: StorageTab;
  label: string;
  count?: string;
}[] = [
  { id: "active", label: "Active Containers", count: "4" },
  { id: "stopped", label: "Stopped", count: "2" },
  { id: "images", label: "Docker Images", count: "7" },
  { id: "build-cache", label: "Build Cache" },
];

export const sampleStorageResources: Record<StorageTab, StorageResource[]> = {
  active: [
    {
      id: "reporun-acme-web",
      name: "reporun-acme-web",
      subtitle: "node:20-alpine · :3000",
      status: "Running",
      usage: "12% · 412 MB",
      size: "1.4 GB",
      action: "Stop",
      details: [
        { label: "Name", value: "reporun-acme-web" },
        { label: "Image", value: "node:20-alpine" },
        { label: "Port", value: "127.0.0.1:3000" },
        { label: "Network", value: "reporun_isolated" },
        { label: "Uptime", value: "2h 14m" },
      ],
    },
    {
      id: "reporun-fastapi-ml",
      name: "reporun-fastapi-ml",
      subtitle: "python:3.11-slim · :8000",
      status: "Running",
      usage: "28% · 1.1 GB",
      size: "2.3 GB",
      action: "Stop",
      details: [
        { label: "Name", value: "reporun-fastapi-ml" },
        { label: "Image", value: "python:3.11-slim" },
        { label: "Port", value: "127.0.0.1:8000" },
        { label: "Network", value: "reporun_isolated" },
        { label: "Uptime", value: "1h 48m" },
      ],
    },
    {
      id: "reporun-vite-ui",
      name: "reporun-vite-ui",
      subtitle: "node:20-alpine · :5173",
      status: "Running",
      usage: "4% · 198 MB",
      size: "860 MB",
      action: "Stop",
      details: [
        { label: "Name", value: "reporun-vite-ui" },
        { label: "Image", value: "node:20-alpine" },
        { label: "Port", value: "127.0.0.1:5173" },
        { label: "Network", value: "reporun_isolated" },
        { label: "Uptime", value: "42m" },
      ],
    },
    {
      id: "reporun-legacy-api",
      name: "reporun-legacy-api",
      subtitle: "node:18-alpine · exited 3d ago",
      status: "Stopped",
      usage: "0% · 0 MB",
      size: "540 MB",
      action: "Remove",
      details: [
        { label: "Name", value: "reporun-legacy-api" },
        { label: "Image", value: "node:18-alpine" },
        { label: "Port", value: "Not published" },
        { label: "Network", value: "reporun_isolated" },
        { label: "Uptime", value: "Exited 3 days ago" },
      ],
    },
  ],
  stopped: [
    {
      id: "reporun-legacy-api",
      name: "reporun-legacy-api",
      subtitle: "node:18-alpine · exited 3d ago",
      status: "Stopped",
      usage: "0% · 0 MB",
      size: "540 MB",
      action: "Remove",
      details: [
        { label: "Name", value: "reporun-legacy-api" },
        { label: "Image", value: "node:18-alpine" },
        { label: "Port", value: "Not published" },
        { label: "Network", value: "reporun_isolated" },
        { label: "Uptime", value: "Exited 3 days ago" },
      ],
    },
    {
      id: "reporun-worker-old",
      name: "reporun-worker-old",
      subtitle: "python:3.10-slim · exited 14d ago",
      status: "Stopped",
      usage: "0% · 0 MB",
      size: "680 MB",
      action: "Remove",
      details: [
        { label: "Name", value: "reporun-worker-old" },
        { label: "Image", value: "python:3.10-slim" },
        { label: "Port", value: "Not published" },
        { label: "Network", value: "reporun_isolated" },
        { label: "Uptime", value: "Exited 14 days ago" },
      ],
    },
  ],
  images: [
    {
      id: "node:20-alpine",
      name: "node:20-alpine",
      subtitle: "linux/amd64 · 2 containers",
      status: "In use",
      usage: "12 layers",
      size: "186 MB",
      action: "Details",
      details: [
        { label: "Image", value: "node:20-alpine" },
        { label: "Platform", value: "linux/amd64" },
        { label: "Layers", value: "12" },
        { label: "Containers", value: "2" },
        { label: "Size", value: "186 MB" },
      ],
    },
    {
      id: "python:3.11-slim",
      name: "python:3.11-slim",
      subtitle: "linux/amd64 · 1 container",
      status: "In use",
      usage: "9 layers",
      size: "128 MB",
      action: "Details",
      details: [
        { label: "Image", value: "python:3.11-slim" },
        { label: "Platform", value: "linux/amd64" },
        { label: "Layers", value: "9" },
        { label: "Containers", value: "1" },
        { label: "Size", value: "128 MB" },
      ],
    },
    {
      id: "postgres:16-alpine",
      name: "postgres:16-alpine",
      subtitle: "linux/amd64 · unused",
      status: "Unused",
      usage: "7 layers",
      size: "92 MB",
      action: "Remove",
      details: [
        { label: "Image", value: "postgres:16-alpine" },
        { label: "Platform", value: "linux/amd64" },
        { label: "Layers", value: "7" },
        { label: "Containers", value: "0" },
        { label: "Size", value: "92 MB" },
      ],
    },
  ],
  "build-cache": [
    {
      id: "npm-dependencies",
      name: "npm dependency layer",
      subtitle: "next-learn-dashboard · package-lock.json",
      status: "Cached",
      usage: "Used 2h ago",
      size: "1.8 GB",
      action: "Details",
      details: [
        { label: "Layer", value: "npm dependency layer" },
        { label: "Project", value: "next-learn-dashboard" },
        { label: "Cache type", value: "npm" },
        { label: "Last used", value: "2 hours ago" },
        { label: "Size", value: "1.8 GB" },
      ],
    },
    {
      id: "pip-wheels",
      name: "Python wheel cache",
      subtitle: "reporun-fastapi-ml · requirements.txt",
      status: "Cached",
      usage: "Used 1d ago",
      size: "1.2 GB",
      action: "Details",
      details: [
        { label: "Layer", value: "Python wheel cache" },
        { label: "Project", value: "reporun-fastapi-ml" },
        { label: "Cache type", value: "pip" },
        { label: "Last used", value: "1 day ago" },
        { label: "Size", value: "1.2 GB" },
      ],
    },
    {
      id: "buildkit-orphan",
      name: "Orphaned BuildKit layers",
      subtitle: "Dangling build cache",
      status: "Unused",
      usage: "Unused 14d",
      size: "1.2 GB",
      action: "Remove",
      details: [
        { label: "Layer", value: "Orphaned BuildKit layers" },
        { label: "Project", value: "Unassigned" },
        { label: "Cache type", value: "BuildKit" },
        { label: "Last used", value: "14 days ago" },
        { label: "Size", value: "1.2 GB" },
      ],
    },
  ],
};

export const dockerDiskAllocation = {
  used: "18.7 GB",
  allocated: "64.0 GB",
  reclaimable: "4.8 GB",
  reclaimableDescription:
    "across 2 stopped containers, 3 dangling images, and stale npm/pip cache layers.",
  segments: [
    { label: "Images", value: "9.4 GB", percent: 18, tone: "images" },
    { label: "Containers", value: "5.1 GB", percent: 10, tone: "containers" },
    { label: "Build Cache", value: "4.2 GB", percent: 8, tone: "cache" },
  ],
} as const;
