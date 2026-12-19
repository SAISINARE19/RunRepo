import { useState } from "react";
import { FileText, ShieldCheck } from "lucide-react";
import {
  sampleScanHistory,
  sampleSecurityFindings,
  securitySeveritySummary,
} from "../mocks/securityScanner";

interface SecurityScannerPageProps {
  onNotice: (message: string) => void;
}

export default function SecurityScannerPage({
  onNotice,
}: SecurityScannerPageProps) {
  const [enforced, setEnforced] = useState(false);

  function showPreviewNotice(action: string) {
    onNotice(
      `${action} is preview-only; no scan or project configuration changed.`,
    );
  }

  return (
    <div className="security-scanner-page">
      <header className="security-scanner-heading">
        <div>
          <h1>Security Scanner</h1>
          <p>
            Pre-execution static analysis, dependency audit, and container
            isolation review
          </p>
          <span className="security-scanner-sample">
            Example findings · no repository scan has been run
          </span>
        </div>
        <div className="security-scanner-heading-actions">
          <button
            className="security-review-button"
            type="button"
            onClick={() => showPreviewNotice("Review Execution Plan")}
          >
            <FileText size={13} aria-hidden="true" />
            Review Execution Plan
          </button>
          <button
            className="security-rescan-button"
            type="button"
            onClick={() => showPreviewNotice("Rescan")}
          >
            <ShieldCheck size={13} aria-hidden="true" />
            Rescan
          </button>
        </div>
      </header>

      <section
        className="security-severity-summary"
        aria-label="Sample security finding counts"
      >
        {securitySeveritySummary.map(({ severity, count, tone }) => (
          <article
            className={`security-severity-card is-${tone}`}
            key={severity}
          >
            <span>{severity}</span>
            <p>{count}</p>
          </article>
        ))}
      </section>

      <div className="security-scanner-content">
        <section
          className="security-findings-list"
          aria-label="Representative sample findings"
        >
          {sampleSecurityFindings.map((finding) => (
            <article
              className="security-finding"
              key={finding.title}
              aria-labelledby={`finding-${finding.severity}-${finding.title.replace(/[^a-z0-9]+/gi, "-").toLowerCase()}`}
            >
              <div className="security-finding-content">
                <div className="security-finding-title">
                  <span
                    className={`security-finding-severity is-${finding.severity.toLowerCase()}`}
                  >
                    {finding.severity}
                  </span>
                  <h2
                    id={`finding-${finding.severity}-${finding.title.replace(/[^a-z0-9]+/gi, "-").toLowerCase()}`}
                  >
                    {finding.title}
                  </h2>
                </div>
                <p>
                  {finding.descriptionBeforeCode}
                  <code
                    className={
                      finding.severity === "High" ? "security-code-value" : ""
                    }
                  >
                    {finding.code}
                  </code>
                  {finding.descriptionAfterCode}
                </p>
              </div>
              {finding.severity === "High" ? (
                <button
                  className={`security-enforce-button${enforced ? " is-enforced" : ""}`}
                  type="button"
                  aria-label={finding.actionLabel}
                  aria-pressed={enforced}
                  onClick={() => {
                    setEnforced((value) => !value);
                    showPreviewNotice(
                      enforced ? "Disable non-root isolation" : "Enforce",
                    );
                  }}
                >
                  {enforced ? "Preview Enforced" : finding.action}
                </button>
              ) : (
                <span
                  className="security-finding-state"
                  aria-label={`Execution plan status: ${finding.action}`}
                >
                  {finding.action}
                </span>
              )}
            </article>
          ))}
          <p className="security-findings-note">
            Showing representative examples; summary counts are illustrative.
          </p>
        </section>

        <aside className="security-scanner-sidebar">
          <section className="security-history-card">
            <h2>Scan History</h2>
            <ul>
              {sampleScanHistory.map(({ date, summary }) => (
                <li key={date}>
                  <span>{date}</span>
                  <strong>{summary}</strong>
                </li>
              ))}
            </ul>
          </section>
          <p className="security-scanner-disclaimer" role="note">
            Static and dependency scans reduce risk but do not guarantee
            repository safety. Always review untrusted code before running.
          </p>
        </aside>
      </div>
    </div>
  );
}
