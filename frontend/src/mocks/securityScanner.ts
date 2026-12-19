export type SecuritySeverity = "High" | "Medium" | "Low";

export interface SecurityFinding {
  severity: SecuritySeverity;
  title: string;
  descriptionBeforeCode: string;
  code: string;
  descriptionAfterCode: string;
  action: string;
  actionLabel: string;
}

export const securitySeveritySummary = [
  { severity: "Critical", count: "0", tone: "critical" },
  { severity: "High", count: "1", tone: "high" },
  { severity: "Medium", count: "2", tone: "medium" },
  { severity: "Low / Info", count: "3", tone: "low" },
] as const;

export const sampleSecurityFindings: SecurityFinding[] = [
  {
    severity: "High",
    title: "Container runs as root user in Dockerfile",
    descriptionBeforeCode:
      "Recommended: Enable RepoRun non-root user isolation (",
    code: "USER node",
    descriptionAfterCode: ") before starting.",
    action: "Enforce",
    actionLabel: "Enforce non-root isolation",
  },
  {
    severity: "Medium",
    title: "Install lifecycle script in prisma@5.20.0",
    descriptionBeforeCode: "Runs ",
    code: "postinstall",
    descriptionAfterCode:
      " inside isolated container without host filesystem access.",
    action: "Sandboxed",
    actionLabel: "",
  },
  {
    severity: "Low",
    title: "Exposed Port 3000 (HTTP)",
    descriptionBeforeCode: "Bound exclusively to ",
    code: "127.0.0.1:3000",
    descriptionAfterCode: " (not exposed to LAN).",
    action: "Loopback",
    actionLabel: "",
  },
];

export const sampleScanHistory = [
  { date: "Today, 00:14", summary: "1H · 2M" },
  { date: "Yesterday", summary: "1H · 2M" },
] as const;
