export const cliVersion = "v1.4.2";

export const cliInstallCommands = [
  {
    id: "homebrew",
    label: "Homebrew command",
    command: "brew install reporun/tap/reporun",
  },
  {
    id: "npm",
    label: "npm command",
    command: "npm install -g @reporun/cli",
  },
];

export const cliReferenceCommands = [
  {
    id: "run",
    command: "reporun run owner/repository",
    description:
      "Clone repository, detect framework, configure env, and start in Docker",
  },
  {
    id: "list",
    command: "reporun list",
    description: "List all imported projects, ports, and live container status",
  },
  {
    id: "stop",
    command: "reporun stop project-name",
    description:
      "Gracefully stop a running container and release bound loopback ports",
  },
  {
    id: "logs",
    command: "reporun logs project-name",
    description:
      "Stream live stdout and stderr logs directly into your terminal",
  },
];

export const integrationCards = [
  {
    id: "vscode",
    name: "VS Code Integration",
    icon: "code",
    status: "Connected",
    description:
      "Attach VS Code directly to any running RepoRun container with one click.",
    action: "Configure",
  },
  {
    id: "github",
    name: "GitHub",
    icon: "github",
    status: "@alexdev",
    description:
      "OAuth connected. Private repositories and PR preview branches enabled.",
    action: "Manage",
  },
  {
    id: "docker",
    name: "Docker Engine",
    icon: "docker",
    status: "v27.2.0",
    description:
      "Connected via local socket. BuildKit and rootless isolation active.",
    action: "Inspect",
  },
  {
    id: "ai-provider",
    name: "AI Provider",
    icon: "ai",
    status: "Configured",
    description:
      "Powers AI Auto Fix dependency resolution and Dockerfile diagnostics.",
    action: "Edit Key",
  },
] as const;
