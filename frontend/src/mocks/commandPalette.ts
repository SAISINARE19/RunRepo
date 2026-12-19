export const commandPaletteQuickActions = [
  {
    id: "import",
    label: "Import Repository from GitHub",
    icon: "plus",
    shortcut: "⌘N",
  },
  {
    id: "preview",
    label: "Open Live Preview",
    icon: "globe",
    shortcut: "⌘P",
  },
  {
    id: "ai-fix",
    label: "Run AI Auto Fix on Build Error",
    icon: "sparkles",
    shortcut: "⌘⇧F",
  },
  {
    id: "theme",
    label: "Switch Theme (Light / Dark / System)",
    icon: "theme",
    shortcut: "⌘T",
  },
] as const;

export const commandPaletteRunningProjects = [
  {
    id: "acme-dashboard",
    name: "acme/nextjs-dashboard",
    port: ":3000",
  },
  {
    id: "ml-inference",
    name: "ml-labs/fastapi-inference",
    port: ":8000",
  },
] as const;

export const commandPaletteNavigation = [
  {
    id: "containers",
    label: "Containers & Storage",
    icon: "box",
    detail: "18.7 GB used",
  },
  {
    id: "environment",
    label: "Environment Variables",
    icon: "key",
    detail: "12 keys",
  },
] as const;
