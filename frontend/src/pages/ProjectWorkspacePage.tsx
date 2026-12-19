import { Code2, Github, RotateCw, Square } from "lucide-react";
import {
  sampleExecutionHistory,
  sampleProjectWorkspace,
} from "../mocks/projectWorkspace";
import { sampleMyProjects } from "../mocks/myProjects";

const workspaceTabs = [
  "Overview",
  "Live Preview",
  "Terminal",
  "Files",
  "Environment",
  "AI Auto Fix",
  "Security",
  "Container",
] as const;

interface ProjectWorkspacePageProps {
  onNotice: (message: string) => void;
  onOpenLivePreview: () => void;
  projectName: string;
}

export default function ProjectWorkspacePage({
  onNotice,
  onOpenLivePreview,
  projectName,
}: ProjectWorkspacePageProps) {
  const project =
    sampleMyProjects.find((item) => item.name === projectName) ??
    sampleMyProjects[0];
  const port = project.port.slice(1);
  const runtime =
    project.framework === "Next.js"
      ? sampleProjectWorkspace.runtime
      : project.framework === "Python / FastAPI"
        ? "FastAPI · Python 3.12"
        : project.framework;
  const baseImage =
    project.framework === "Python / FastAPI"
      ? "python:3.12-slim"
      : sampleProjectWorkspace.baseImage;

  return (
    <div className="project-workspace-page">
      <header className="project-workspace-heading">
        <div className="project-workspace-summary">
          <span className="project-workspace-avatar">{project.initials}</span>
          <div className="project-workspace-identity">
            <div className="project-workspace-title">
              <h1>{project.name}</h1>
              <span
                className={`project-workspace-status${project.status === "Running" ? " is-running" : ""}`}
              >
                {project.status} · {project.port}
              </span>
            </div>
            <p className="project-workspace-repository">
              <Github size={12} aria-hidden="true" />
              github.com/{project.repository}
              <span>· {project.branch}</span>
            </p>
            <p className="project-workspace-preview-note">
              Sample workspace data · live container integration isn't
              connected.
            </p>
          </div>
        </div>
        <div className="project-workspace-actions">
          <button
            className="workspace-action-button"
            type="button"
            onClick={() =>
              onNotice(
                `VS Code integration isn't connected; ${project.name} was not opened.`,
              )
            }
          >
            <Code2 size={14} />
            Open in VS Code
          </button>
          <button
            className="workspace-action-button"
            type="button"
            onClick={() =>
              onNotice(
                `Restart is preview-only; ${project.name} was not restarted.`,
              )
            }
          >
            <RotateCw size={14} />
            Restart
          </button>
          <button
            className="workspace-stop-button"
            type="button"
            onClick={() =>
              onNotice(
                `Stop is preview-only; ${project.name} is not connected to a container.`,
              )
            }
          >
            <Square size={13} />
            Stop
          </button>
        </div>
      </header>

      <nav
        className="project-workspace-tabs"
        role="tablist"
        aria-label="Project workspace sections"
      >
        {workspaceTabs.map((tab) => (
          <button
            className={`project-workspace-tab${tab === "Overview" ? " is-active" : ""}`}
            key={tab}
            type="button"
            role="tab"
            aria-selected={tab === "Overview"}
            onClick={() => {
              if (tab === "Live Preview") {
                onOpenLivePreview();
              } else if (tab !== "Overview") {
                onNotice(
                  `${tab} isn't included in this project workspace preview.`,
                );
              }
            }}
          >
            {tab}
          </button>
        ))}
      </nav>

      <div className="project-workspace-grid">
        <div className="project-workspace-main-column">
          <section
            className="workspace-telemetry-card"
            aria-labelledby="workspace-telemetry-title"
          >
            <header>
              <h2 id="workspace-telemetry-title">Live Resource Telemetry</h2>
              <span>Uptime: {sampleProjectWorkspace.uptime}</span>
            </header>
            <div className="workspace-telemetry-metrics">
              <article>
                <span>CPU</span>
                <strong>{project.cpuLabel}</strong>
              </article>
              <article>
                <span>Memory</span>
                <strong>{project.memoryLabel.replace("MB", " MB")}</strong>
              </article>
              <article>
                <span>Network I/O</span>
                <strong>{sampleProjectWorkspace.networkIo}</strong>
              </article>
            </div>
          </section>

          <section
            className="workspace-history-card"
            aria-labelledby="workspace-history-title"
          >
            <h2 id="workspace-history-title">Execution History</h2>
            <ul>
              {sampleExecutionHistory.map((item) => (
                <li key={item.build}>
                  <span className="workspace-history-build">
                    {item.build} · {item.branch} ({item.commit})
                  </span>
                  <span
                    className={`workspace-history-result is-${item.status}`}
                  >
                    {item.result} · {item.duration} · {item.age}
                  </span>
                </li>
              ))}
            </ul>
          </section>
        </div>

        <section
          className="workspace-container-card"
          aria-labelledby="workspace-container-title"
        >
          <h2 id="workspace-container-title">Container Details</h2>
          <dl>
            <div>
              <dt>Container ID</dt>
              <dd>{sampleProjectWorkspace.containerId}</dd>
            </div>
            <div>
              <dt>Base Image</dt>
              <dd>{baseImage}</dd>
            </div>
            <div>
              <dt>Port Mapping</dt>
              <dd>
                {port} → {port}
              </dd>
            </div>
            <div>
              <dt>Network</dt>
              <dd>{sampleProjectWorkspace.network}</dd>
            </div>
            <div>
              <dt>Runtime</dt>
              <dd>{runtime}</dd>
            </div>
            <div>
              <dt>Volume</dt>
              <dd>{sampleProjectWorkspace.volume}</dd>
            </div>
          </dl>
        </section>
      </div>
    </div>
  );
}
