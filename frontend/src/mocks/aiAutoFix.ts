export const sampleAiAutoFix = {
  confidence: "96%",
  error: {
    title: "ECONNREFUSED 127.0.0.1:5432",
    failedStep: "Starting application · Build #12",
    stack: [
      "Error: connect ECONNREFUSED 127.0.0.1:5432",
      "  at TCPConnectWrap.afterConnect [as oncomplete]",
      "  env: DATABASE_URL=postgres://localhost:5432/app",
    ],
  },
  history: [
    { issue: "ECONNREFUSED :5432", status: "Active", tone: "error" },
    { issue: "uvicorn bind 0.0.0.0", status: "Patched", tone: "success" },
  ],
  rootCause:
    "Inside Docker, localhost resolves to the app container itself rather than the sibling PostgreSQL service on the reporun-bridge network.",
  affectedFile: ".env.local",
  diff: {
    before:
      '- DATABASE_URL="postgresql://${DB_USER}:${DB_PASSWORD}@localhost:5432/app"',
    after:
      '+ DATABASE_URL="postgresql://${DB_USER}:${DB_PASSWORD}@pg-local:5432/app"',
  },
  proposedCommand: "docker network connect reporun-bridge pg-local",
} as const;
