import { useRef, useState } from "react";
import {
  ArrowRight,
  Box,
  ClipboardPaste,
  Command,
  Cpu,
  FolderGit2,
  Github,
  HardDrive,
  Link,
  Play,
  ScanSearch,
  Square,
} from "lucide-react";
import {
  sampleActivities,
  sampleMetrics,
  sampleProjects,
  sampleRepositoryUrl,
} from "../mocks/overview";

interface OverviewPageProps {
  onMyProjects: () => void;
  onNewProject: () => void;
  onNotice: (message: string) => void;
  onOpenPalette: () => void;
}

function MetricIcon({
  icon,
}: {
  icon: (typeof sampleMetrics)[number]["icon"];
}) {
  if (icon === "projects") return <FolderGit2 size={15} />;
  if (icon === "containers") return <Box size={15} />;
  if (icon === "cpu") return <Cpu size={15} className="metric-primary-icon" />;
  if (icon === "memory") {
    return (
      <span className="memory-gauge" aria-hidden="true">
        <span />
      </span>
    );
  }
  if (icon === "disk") return <HardDrive size={15} />;
  return <span className="running-indicator" aria-hidden="true" />;
}

export default function OverviewPage({
  onMyProjects,
  onNewProject,
  onNotice,
  onOpenPalette,
}: OverviewPageProps) {
  const [repositoryUrl, setRepositoryUrl] = useState(sampleRepositoryUrl);
  const repositoryInput = useRef<HTMLInputElement>(null);

  return (
    <div className="overview-content">
      <div className="overview-heading">
        <div>
          <h1>Welcome back, Alex</h1>
          <p>
            Sample workspace data · Docker, project, and resource values are
            illustrative only.
          </p>
        </div>
        <div className="overview-heading-actions">
          <button
            className="dashboard-button dashboard-button-secondary command-button"
            type="button"
            onClick={onOpenPalette}
          >
            <Command size={14} />
            <span>Command Palette</span>
            <kbd>⌘K</kbd>
          </button>
          <button
            className="dashboard-button dashboard-button-primary"
            type="button"
            onClick={onNewProject}
          >
            <span className="new-project-plus">+</span>
            New Project
          </button>
        </div>
      </div>

      <section className="import-card" aria-labelledby="quick-import-title">
        <div className="import-card-heading">
          <div className="section-title">
            <Github size={15} className="primary-icon" aria-hidden="true" />
            <h2 id="quick-import-title">Quick Import from GitHub</h2>
          </div>
          <div className="framework-list">
            <span>Auto-detects:</span>
            {["Next.js", "React", "Python", "Node.js", "Docker"].map((item) => (
              <span className="framework-badge" key={item}>
                {item}
              </span>
            ))}
          </div>
        </div>

        <div className="import-controls">
          <div className="repository-input-wrap">
            <Link size={14} aria-hidden="true" />
            <input
              ref={repositoryInput}
              id="repository-url"
              type="url"
              value={repositoryUrl}
              onChange={(event) => setRepositoryUrl(event.target.value)}
              aria-label="GitHub Repository URL"
              spellCheck={false}
            />
          </div>
          <button
            className="dashboard-button dashboard-button-tertiary"
            type="button"
            onClick={() =>
              onNotice("Clipboard paste is not connected in this preview.")
            }
          >
            <ClipboardPaste size={14} />
            Paste
          </button>
          <button
            className="dashboard-button dashboard-button-primary analyze-button"
            type="button"
            onClick={() =>
              onNotice(
                "Repository analysis isn't connected. No clone or install was started.",
              )
            }
          >
            <ScanSearch size={14} />
            Analyze Repository
          </button>
        </div>
      </section>

      <section className="metrics-grid" aria-label="Workspace metrics">
        {sampleMetrics.map((metric) => (
          <article className="metric-card" key={metric.label}>
            <div className="metric-card-label">
              <span>{metric.label}</span>
              <MetricIcon icon={metric.icon} />
            </div>
            <div className="metric-card-value-row">
              <p className={metric.icon === "memory" ? "memory-value" : ""}>
                {metric.value}
              </p>
              {metric.icon === "cpu" && (
                <svg
                  className="cpu-sparkline"
                  viewBox="0 0 56 20"
                  aria-hidden="true"
                >
                  <path d="M2 16 12 12 22 14 32 7 42 10 54 4" />
                </svg>
              )}
              {metric.icon === "disk" && (
                <span className="disk-progress">
                  <span />
                </span>
              )}
            </div>
          </article>
        ))}
      </section>

      <div className="overview-lower-grid">
        <section
          className="projects-card"
          aria-labelledby="recent-projects-title"
        >
          <div className="card-heading">
            <h2 id="recent-projects-title">Recent Projects</h2>
            <button
              type="button"
              className="view-all-button"
              onClick={onMyProjects}
            >
              View all 14 <ArrowRight size={12} />
            </button>
          </div>
          <div className="project-list">
            {sampleProjects.map((project) => {
              const isRunning = project.status === "Running";
              return (
                <article className="project-row" key={project.name}>
                  <div className="project-summary">
                    <span className="project-avatar">{project.initials}</span>
                    <div className="project-copy">
                      <div className="project-title-line">
                        <h3>{project.name}</h3>
                        <span
                          className={`project-status${isRunning ? " is-running" : ""}`}
                        >
                          {project.status}
                        </span>
                      </div>
                      <p>
                        {project.repository} · {project.branch} ·{" "}
                        {project.updated}
                      </p>
                    </div>
                  </div>
                  <div className="project-actions">
                    <span className="project-port">{project.port}</span>
                    {isRunning ? (
                      <>
                        <button
                          type="button"
                          className="project-button"
                          onClick={() =>
                            onNotice(
                              "Project controls are illustrative; no container is connected.",
                            )
                          }
                        >
                          Open
                        </button>
                        <button
                          type="button"
                          className="stop-button"
                          aria-label={`Stop ${project.name} (preview only)`}
                          onClick={() =>
                            onNotice(
                              "Container controls are illustrative; no container was stopped.",
                            )
                          }
                        >
                          <Square size={12} />
                        </button>
                      </>
                    ) : (
                      <button
                        type="button"
                        className="start-button"
                        onClick={() =>
                          onNotice(
                            "Container controls are illustrative; no container was started.",
                          )
                        }
                      >
                        <Play size={11} />
                        Start
                      </button>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        <div className="overview-side-cards">
          <section className="health-card" aria-labelledby="health-title">
            <div className="health-card-heading">
              <h2 id="health-title">Docker System Health</h2>
              <span>Sample</span>
            </div>
            <div className="health-details">
              <div>
                <span>Engine</span>
                <strong>v27.1.1</strong>
              </div>
              <div>
                <span>Images</span>
                <strong>12 (9.4 GB)</strong>
              </div>
            </div>
          </section>

          <section className="activity-card" aria-labelledby="activity-title">
            <h2 id="activity-title">Recent Activity</h2>
            <div className="activity-list">
              {sampleActivities.map((activity) => (
                <div className="activity-row" key={activity.summary}>
                  <span
                    className={`activity-dot ${activity.color}`}
                    aria-hidden="true"
                  />
                  <div>
                    <p>{activity.summary}</p>
                    <span>{activity.time}</span>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
