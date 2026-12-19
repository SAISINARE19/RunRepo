import {
  Check,
  CheckCircle2,
  Code2,
  Copy,
  ExternalLink,
  PanelTop,
  RotateCcw,
  Sparkles,
  Terminal,
} from "lucide-react";
import {
  sampleBuildLogs,
  sampleBuildProject,
  sampleBuildSteps,
} from "../mocks/buildProgress";

interface BuildProgressPageProps {
  onNotice: (message: string) => void;
  onOpenLivePreview: () => void;
}

function getLogText() {
  return sampleBuildLogs
    .map(
      ({ timestamp, category, message }) =>
        `${timestamp}  [${category}] ${message}`,
    )
    .join("\n");
}

export default function BuildProgressPage({
  onNotice,
  onOpenLivePreview,
}: BuildProgressPageProps) {
  async function copyLogs() {
    try {
      await navigator.clipboard.writeText(getLogText());
      onNotice("Sample build logs copied to the clipboard.");
    } catch {
      onNotice("Could not copy the sample logs. Clipboard access was denied.");
    }
  }

  return (
    <div className="build-progress-page">
      <header className="build-progress-heading">
        <div className="build-project-summary">
          <span className="build-project-icon" aria-hidden="true">
            <CheckCircle2 size={20} />
          </span>
          <div className="build-project-copy">
            <div className="build-project-title">
              <h1>{sampleBuildProject.name}</h1>
              <span className="build-ready-badge">
                Ready · {sampleBuildProject.duration}
              </span>
            </div>
            <p className="build-project-repository">
              {sampleBuildProject.repository} · {sampleBuildProject.branch} ·
              container {sampleBuildProject.containerId}
            </p>
            <p className="build-preview-label">
              Sample preview · no commands were run or container created
            </p>
          </div>
        </div>

        <div className="build-header-actions">
          <button
            className="build-secondary-button"
            type="button"
            onClick={() =>
              onNotice(
                "VS Code integration isn't connected; no project was opened.",
              )
            }
          >
            <Code2 size={14} />
            Open in VS Code
          </button>
          <button
            className="build-secondary-button"
            type="button"
            onClick={onOpenLivePreview}
          >
            <PanelTop size={14} />
            Live Preview
          </button>
          <button
            className="build-open-button"
            type="button"
            onClick={() =>
              onNotice(
                "The sample application is not running; no browser window was opened.",
              )
            }
          >
            <ExternalLink size={14} />
            Open Application
          </button>
        </div>
      </header>

      <div className="build-progress-panels">
        <section
          className="build-timeline-card"
          aria-labelledby="execution-timeline-title"
        >
          <div>
            <div className="build-card-heading">
              <h2 id="execution-timeline-title">Execution Timeline</h2>
              <span>
                {sampleBuildSteps.length} / {sampleBuildSteps.length} steps
              </span>
            </div>

            <ol className="build-steps-list">
              {sampleBuildSteps.map((step, index) => {
                const isLastStep = index === sampleBuildSteps.length - 1;
                return (
                  <li
                    className={`build-step${isLastStep ? " is-final" : ""}`}
                    key={step.label}
                  >
                    <span className="build-step-name">
                      {isLastStep ? (
                        <CheckCircle2 size={14} aria-hidden="true" />
                      ) : (
                        <Check size={14} aria-hidden="true" />
                      )}
                      {step.label}
                    </span>
                    <span className="build-step-duration">{step.duration}</span>
                  </li>
                );
              })}
            </ol>
          </div>

          <footer className="build-timeline-actions">
            <button
              className="build-rebuild-button"
              type="button"
              onClick={() =>
                onNotice(
                  "Rebuild is a preview only. No commands were run or container created.",
                )
              }
            >
              <RotateCcw size={13} />
              Rebuild
            </button>
            <button
              className="build-ai-fix-button"
              type="button"
              onClick={() =>
                onNotice(
                  "AI Auto Fix isn't connected; no files or commands were changed.",
                )
              }
            >
              <Sparkles size={13} />
              AI Auto Fix
            </button>
          </footer>
        </section>

        <section className="build-logs-card" aria-labelledby="build-logs-title">
          <header className="build-logs-heading">
            <h2 id="build-logs-title">
              <Terminal size={14} aria-hidden="true" />
              Build &amp; Runtime Logs
            </h2>
            <div>
              <span>{sampleBuildLogs.length} sample lines</span>
              <button
                className="build-copy-button"
                type="button"
                onClick={copyLogs}
              >
                <Copy size={12} />
                Copy
              </button>
            </div>
          </header>
          <pre className="build-log-output" aria-label="Sample build logs">
            {sampleBuildLogs.map((log) => (
              <span className="build-log-line" key={log.timestamp}>
                <span className="build-log-timestamp">{log.timestamp}</span>
                {"  "}
                <span className={`build-log-category is-${log.tone}`}>
                  [{log.category}]
                </span>{" "}
                <span>{log.message}</span>
                {"\n"}
              </span>
            ))}
          </pre>
        </section>
      </div>
    </div>
  );
}
