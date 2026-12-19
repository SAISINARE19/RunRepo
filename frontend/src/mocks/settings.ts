export type SettingsCategoryId =
  | "general"
  | "appearance"
  | "docker-runtime"
  | "resource-limits"
  | "ai-providers"
  | "security"
  | "storage"
  | "keyboard-shortcuts"
  | "updates"
  | "about";

export const settingsCategories: {
  id: SettingsCategoryId;
  label: string;
  target: "appearance" | "workspace" | "about" | null;
}[] = [
  { id: "general", label: "General", target: null },
  { id: "appearance", label: "Appearance", target: "appearance" },
  { id: "docker-runtime", label: "Docker & Runtime", target: "workspace" },
  { id: "resource-limits", label: "Resource Limits", target: "workspace" },
  { id: "ai-providers", label: "AI Providers", target: null },
  { id: "security", label: "Security", target: null },
  { id: "storage", label: "Storage", target: null },
  { id: "keyboard-shortcuts", label: "Keyboard Shortcuts", target: null },
  { id: "updates", label: "Updates", target: null },
  { id: "about", label: "About RepoRun", target: "about" },
];

export const settingsDefaults = {
  glassIntensity: "Balanced (Default)",
  projectDirectory: "~/RepoRun/projects",
  runtime: "Docker Desktop (Isolated)",
  maxCpu: "4 vCPU",
  maxMemory: "8 GB",
  autoCleanup: true,
} as const;

export const settingsOptions = {
  glassIntensity: ["Subtle", "Balanced (Default)", "Frosted"],
  runtime: ["Docker Desktop (Isolated)", "OrbStack", "Podman"],
  maxCpu: ["2 vCPU", "4 vCPU", "8 vCPU"],
  maxMemory: ["4 GB", "8 GB", "16 GB"],
} as const;
