import { useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  ExternalLink,
  Maximize2,
  Minimize2,
  Monitor,
  RotateCw,
  Smartphone,
  Tablet,
  Terminal,
} from "lucide-react";
import { sampleLivePreview } from "../mocks/livePreview";
import { sampleMyProjects } from "../mocks/myProjects";
import { sampleProjectWorkspace } from "../mocks/projectWorkspace";

const viewportOptions = [
  {
    key: "desktop",
    label: "Desktop viewport",
    icon: Monitor,
    resolution: "1280 × 720",
    maxWidth: "100%",
  },
  {
    key: "tablet",
    label: "Tablet viewport",
    icon: Tablet,
    resolution: "768 × 1024",
    maxWidth: "768px",
  },
  {
    key: "mobile",
    label: "Mobile viewport",
    icon: Smartphone,
    resolution: "390 × 844",
    maxWidth: "390px",
  },
] as const;

type PreviewViewport = (typeof viewportOptions)[number]["key"];

interface LivePreviewPageProps {
  onNotice: (message: string) => void;
  projectName: string;
}

export default function LivePreviewPage({
  onNotice,
  projectName,
}: LivePreviewPageProps) {
  const project =
    sampleMyProjects.find((item) => item.name === projectName) ??
    sampleMyProjects[0];
  const port = project.port.slice(1);
  const [viewport, setViewport] = useState<PreviewViewport>("desktop");
  const [consoleOpen, setConsoleOpen] = useState(true);
  const [fullscreen, setFullscreen] = useState(false);
  const [previewUrl, setPreviewUrl] = useState(
    `http://localhost:${port}${sampleLivePreview.route}`,
  );
  const selectedViewport =
    viewportOptions.find((option) => option.key === viewport) ??
    viewportOptions[0];

  function showPreviewNotice(action: string) {
    onNotice(
      `${action} is preview-only; no container or browser was accessed.`,
    );
  }

  return (
    <div className={`live-preview-page${fullscreen ? " is-fullscreen" : ""}`}>
      <div
        className="live-preview-toolbar"
        role="toolbar"
        aria-label="Browser preview controls"
      >
        <div className="live-preview-history-controls">
          <button
            className="preview-icon-button"
            type="button"
            aria-label="Back"
            onClick={() => showPreviewNotice("Browser history")}
          >
            <ArrowLeft size={15} aria-hidden="true" />
          </button>
          <button
            className="preview-icon-button"
            type="button"
            aria-label="Forward"
            onClick={() => showPreviewNotice("Browser history")}
          >
            <ArrowRight size={15} aria-hidden="true" />
          </button>
          <button
            className="preview-icon-button"
            type="button"
            aria-label="Refresh"
            onClick={() => showPreviewNotice("Refresh")}
          >
            <RotateCw size={15} aria-hidden="true" />
          </button>
        </div>

        <label className="live-preview-address">
          <span className="live-preview-address-dot" aria-hidden="true" />
          <input
            type="url"
            value={previewUrl}
            aria-label="Preview URL"
            onChange={(event) => setPreviewUrl(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Enter") {
                event.preventDefault();
                showPreviewNotice("Preview navigation");
              }
            }}
          />
        </label>

        <div className="live-preview-toolbar-actions">
          <div
            className="live-preview-viewport-controls"
            role="group"
            aria-label="Viewport size"
          >
            {viewportOptions.map(({ key, label, icon: Icon }) => (
              <button
                className={`preview-viewport-button${viewport === key ? " is-active" : ""}`}
                key={key}
                type="button"
                aria-label={label}
                aria-pressed={viewport === key}
                onClick={() => setViewport(key)}
              >
                <Icon size={14} aria-hidden="true" />
              </button>
            ))}
          </div>
          <span className="live-preview-resolution">
            {selectedViewport.resolution}
          </span>
          <button
            className={`preview-console-toggle${consoleOpen ? " is-active" : ""}`}
            type="button"
            aria-controls="live-preview-console-panel"
            aria-expanded={consoleOpen}
            onClick={() => setConsoleOpen((open) => !open)}
          >
            <Terminal size={13} aria-hidden="true" />
            Console
          </button>
          <button
            className="preview-icon-button preview-toolbar-action"
            type="button"
            aria-label="Open in external browser"
            onClick={() => showPreviewNotice("Open in external browser")}
          >
            <ExternalLink size={14} aria-hidden="true" />
          </button>
          <button
            className="preview-icon-button preview-toolbar-action"
            type="button"
            aria-label={
              fullscreen ? "Exit fullscreen preview" : "Fullscreen preview"
            }
            aria-pressed={fullscreen}
            onClick={() => setFullscreen((value) => !value)}
          >
            {fullscreen ? (
              <Minimize2 size={14} aria-hidden="true" />
            ) : (
              <Maximize2 size={14} aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      <section
        className="live-preview-frame"
        aria-label="Embedded application preview"
      >
        <div
          className={`live-preview-content is-${viewport}`}
          style={{ maxWidth: selectedViewport.maxWidth }}
        >
          <header className="live-preview-app-heading">
            <div>
              <h1>{sampleLivePreview.title}</h1>
              <p>
                Sample preview for {project.name} · container{" "}
                {sampleProjectWorkspace.containerId.slice(0, 8)} (:{port})
              </p>
            </div>
            <span className="live-preview-sample-status">Sample Preview</span>
          </header>

          <div className="live-preview-metrics">
            {sampleLivePreview.metrics.map(({ label, value }) => (
              <article className="live-preview-metric" key={label}>
                <span>{label}</span>
                <strong>{value}</strong>
              </article>
            ))}
          </div>
        </div>
      </section>

      {consoleOpen && (
        <section
          className="live-preview-console"
          id="live-preview-console-panel"
          aria-label="Runtime Console sample logs"
        >
          <header>
            <span>Runtime Console · localhost:{port}</span>
            <span>
              {sampleLivePreview.log.method} {sampleLivePreview.route}{" "}
              {sampleLivePreview.log.status} in {sampleLivePreview.log.duration}
            </span>
          </header>
          <pre>
            <code>
              <span className="live-preview-log-time">
                {sampleLivePreview.log.timestamp}
              </span>{" "}
              <span className="live-preview-log-method">
                {sampleLivePreview.log.method} {sampleLivePreview.route}
              </span>{" "}
              {sampleLivePreview.log.status} in {sampleLivePreview.log.duration}{" "}
              ({sampleLivePreview.log.details}){"\n"}
            </code>
          </pre>
        </section>
      )}
    </div>
  );
}
