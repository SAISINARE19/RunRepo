export const systemRequirementSamples = [
  {
    name: "Git CLI",
    detail: "git version 2.45.1",
    status: "Installed",
    icon: "git",
  },
  {
    name: "Docker Runtime",
    detail: "Docker 27.1.1 (arm64)",
    status: "Installed",
    icon: "docker",
  },
  {
    name: "Docker Engine Daemon",
    detail: "unix:///var/run/docker.sock",
    status: "Connected",
    icon: "activity",
  },
] as const;
