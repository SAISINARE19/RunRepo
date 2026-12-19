import { RotateCcw, ScanLine, Sparkles, Undo2 } from "lucide-react";
import { sampleAiAutoFix } from "../mocks/aiAutoFix";

interface AiAutoFixPageProps {
  onNotice: (message: string) => void;
}

export default function AiAutoFixPage({ onNotice }: AiAutoFixPageProps) {
  function showPreviewNotice(action: string) {
    onNotice(`${action} is preview-only; no files or commands were changed.`);
  }

  return (
    <div className="ai-auto-fix-page">
      <div className="ai-auto-fix-glow" aria-hidden="true" />
      <header className="ai-auto-fix-heading">
        <div className="ai-auto-fix-intro">
          <div className="ai-auto-fix-title">
            <h1>AI Auto Fix</h1>
            <span className="ai-confidence-badge">
              {sampleAiAutoFix.confidence} Confidence
            </span>
          </div>
          <p>
            Automated container diagnostics, root-cause analysis, and patch
            verification
          </p>
          <span className="ai-sample-indicator">
            Sample analysis · no AI or container connection
          </span>
        </div>
        <div className="ai-auto-fix-heading-actions">
          <button
            className="ai-secondary-button"
            type="button"
            onClick={() => showPreviewNotice("Analyze Error")}
          >
            <ScanLine size={14} aria-hidden="true" />
            Analyze Error
          </button>
          <button
            className="ai-secondary-button"
            type="button"
            onClick={() => showPreviewNotice("Rollback Changes")}
          >
            <Undo2 size={14} aria-hidden="true" />
            Rollback Changes
          </button>
        </div>
      </header>

      <div className="ai-auto-fix-grid">
        <div className="ai-auto-fix-left-column">
          <section
            className="ai-detected-error-card"
            aria-labelledby="detected-error-title"
          >
            <header>
              <h2 id="detected-error-title">Detected Error</h2>
              <span className="ai-severity-badge">Critical</span>
            </header>
            <div className="ai-error-summary">
              <strong>{sampleAiAutoFix.error.title}</strong>
              <span>{sampleAiAutoFix.error.failedStep}</span>
            </div>
            <pre className="ai-error-stack">
              <code>
                <span>{sampleAiAutoFix.error.stack[0]}</span>
                {"\n"}
                <span>{sampleAiAutoFix.error.stack[1]}</span>
                {"\n"}
                <span>{sampleAiAutoFix.error.stack[2]}</span>
              </code>
            </pre>
          </section>

          <section
            className="ai-error-history-card"
            aria-labelledby="error-history-title"
          >
            <h2 id="error-history-title">Error History</h2>
            <ul>
              {sampleAiAutoFix.history.map((item) => (
                <li key={item.issue}>
                  <span>{item.issue}</span>
                  <span className={`ai-history-status is-${item.tone}`}>
                    {item.status}
                  </span>
                </li>
              ))}
            </ul>
          </section>
        </div>

        <section
          className="ai-solution-card"
          aria-labelledby="root-cause-title"
        >
          <div className="ai-root-cause">
            <div className="ai-root-cause-icon" aria-hidden="true">
              <Sparkles size={15} />
            </div>
            <div>
              <h2 id="root-cause-title">Root Cause Analysis</h2>
              <p>
                Inside Docker, <code>localhost</code> resolves to the app
                container itself rather than the sibling PostgreSQL service on
                the <code>reporun-bridge</code> network.
              </p>
            </div>
          </div>

          <div className="ai-affected-file">
            <span>Affected File</span>
            <code>{sampleAiAutoFix.affectedFile}</code>
          </div>

          <div className="ai-code-diff" aria-label="Sample proposed code diff">
            <header>Diff: {sampleAiAutoFix.affectedFile}</header>
            <div className="ai-code-diff-lines">
              <code className="ai-diff-line is-remove">
                {sampleAiAutoFix.diff.before}
              </code>
              <code className="ai-diff-line is-add">
                {sampleAiAutoFix.diff.after}
              </code>
            </div>
          </div>

          <div className="ai-proposed-command">
            <code>{sampleAiAutoFix.proposedCommand}</code>
            <span>Proposed command · not executed</span>
          </div>

          <footer className="ai-fix-actions">
            <button
              className="ai-secondary-button"
              type="button"
              onClick={() => showPreviewNotice("Reject Fix")}
            >
              Reject Fix
            </button>
            <div>
              <button
                className="ai-secondary-button"
                type="button"
                onClick={() => showPreviewNotice("Retry Build")}
              >
                <RotateCcw size={13} aria-hidden="true" />
                Retry Build
              </button>
              <button
                className="ai-approve-button"
                type="button"
                onClick={() => showPreviewNotice("Approve & Apply Fix")}
              >
                <Sparkles size={14} aria-hidden="true" />
                Approve &amp; Apply Fix
              </button>
            </div>
          </footer>
        </section>
      </div>
    </div>
  );
}
