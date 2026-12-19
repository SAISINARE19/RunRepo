# RepoRun Development Instructions

## Project workflow

RepoRun is developed frontend-first. The project owner supplies Google Stitch
designs one screen at a time.

1. Implement only the particular screen explicitly supplied and requested.
2. Treat the supplied design as the source of truth; do not redesign it.
3. Preserve previously approved screens and components.
4. Test the screen, make requested corrections, and wait for approval.
5. Do not move to another screen until instructed.
6. Do not start backend work until the entire frontend has been approved.

## UI implementation

- Match the provided layout, colors, spacing, typography, borders, shadows, and
  icons as closely as possible.
- Support dark and light themes where the supplied design calls for them.
- Use reusable components, consistent design tokens, responsive desktop
  layouts, and subtle motion.
- Keep mock data separate from UI components.
- Make frontend interactions work without a backend when practical; clearly
  distinguish simulations from real backend functionality.
- Keep TypeScript modular, typed, and consistent with existing patterns.

## Scope restrictions

Unless explicitly requested, do not implement application screens, dashboard,
sidebar, navigation, authentication, backend APIs, Docker functionality, AI
functionality, external service integrations, databases, or other planned
features. Do not create sample projects or unnecessary placeholder components.
Do not push to GitHub.

## Project context

Read [docs/PROJECT_CONTEXT.md](docs/PROJECT_CONTEXT.md) for the product overview,
technology stack, and planned capabilities. Track approved milestones in
[docs/ROADMAP.md](docs/ROADMAP.md).
