# RepoRun Project Context

## Overview

**RepoRun** is a desktop developer tool with the tagline **“Any repository. One
click. Ready to run.”** Its long-term goal is to let people provide a GitHub
repository URL and prepare, configure, install, and run that project in an
isolated Docker environment.

The project is being developed frontend-first. The owner will supply Google
Stitch designs one screen at a time; implement only the screen explicitly
provided, preserve approved work, and wait for approval before moving on.

## Current implementation state

The frontend includes the first-run onboarding screen, the supplied Overview
dashboard, the Import New Repository flow, a Build & Execution Progress
preview, the My Projects screen, a Project Workspace overview, a Live Preview
screen, an Integrated Terminal screen, an AI Auto Fix preview, an
Environment Variables preview, a Running Projects preview, a Security Scanner
preview, a Containers & Storage preview, a CLI & Integrations preview, and a
Settings preview. These screens use a reusable app
shell with the workspace top bar, global search/preview command palette, theme
controls, and collapsible sidebar.
Dashboard metrics, repository analysis, build steps, logs, project records,
resource telemetry, container details, embedded application content, runtime
console and terminal output, AI Auto Fix analysis, environment variable values,
running-container metrics, and storage allocations are clearly identified
sample content.
Security Scanner findings and history are illustrative examples, not results
from an actual scan. UI actions are previews; they do not scan repositories,
review execution plans, clone repositories, execute terminal commands, apply
code fixes, start, stop, restart, or remove containers, prune storage, persist
or encrypt environment variables, open projects in external apps, or access
live system telemetry. CLI commands and integration statuses are illustrative;
copy actions only copy sample command text, and verify/configure/manage controls
do not inspect local tools or connect to external services.
The Command Palette is a preview modal with searchable sample actions,
running-project rows, and navigation targets. URL paste and keyboard activation
navigate only through existing preview screens; no terminal command or external
service is executed.
Settings changes other than the shared theme and reduced-motion preference are
local preview state; runtime, cleanup, and update controls do not change system
configuration or contact services.

The Electron shell has a context-isolated preload with only window-control IPC.
No backend or repository runner is implemented.

## Technology stack

### Frontend

- React and TypeScript
- Vite
- Tailwind CSS and shadcn/ui
- Lucide React
- Motion, Zustand, React Router, xterm.js, and Recharts may be introduced only
  when a requested screen or approved feature needs them.

### Desktop

- Electron
- Preload boundary with context isolation enabled and Node integration disabled
- Narrow IPC for native window controls

### Future backend (not initialized)

- Python, FastAPI, Docker SDK, SQLite, WebSocket, and Typer
- Configurable AI provider integration

## Planned capabilities

Long-term plans include GitHub cloning; language and framework detection;
dependency installation; isolated Docker execution; build and runtime logs; AI
Auto Fix; live preview; environment variable management; project history;
multiple concurrent projects; VS Code integration; resource monitoring;
cleanup; security scanning; CLI support; container management; a command
palette; dark, light, and system themes; and polished motion and glassmorphism.

The planned capabilities above are not implemented integrations. Current UI
prototypes use sample data and preview-only actions.
