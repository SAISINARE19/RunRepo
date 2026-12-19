import { RotateCw, Square } from "lucide-react";
import {
  runningProjectMetrics,
  sampleRunningProjects,
} from "../mocks/runningProjects";

interface RunningProjectsPageProps {
  onNotice: (message: string) => void;
}

export default function RunningProjectsPage({
  onNotice,
}: RunningProjectsPageProps) {
  function showPreviewNotice(action: string, projectName?: string) {
    const target = projectName ? ` ${projectName}` : "";
    onNotice(`${action}${target} is preview-only; no container was changed.`);
  }

  return (
    <div className="running-projects-page">
      <header className="running-projects-heading">
        <div>
          <h1>Running Projects</h1>
          <p>Live container resource allocation across 4 active applications</p>
        </div>
        <button
          className="running-stop-all"
          type="button"
          onClick={() => showPreviewNotice("Stop All")}
        >
          <Square size={13} aria-hidden="true" />
          Stop All
        </button>
      </header>

      <section
        className="running-project-metrics"
        aria-label="Sample container resource metrics"
      >
        {runningProjectMetrics.map(({ label, value }) => (
          <article className="running-project-metric" key={label}>
            <span>{label}</span>
            <p>{value}</p>
          </article>
        ))}
      </section>

      <div className="running-project-table-wrap">
        <table className="running-project-table">
          <thead>
            <tr>
              <th scope="col">Project</th>
              <th scope="col">Container ID</th>
              <th scope="col">Framework</th>
              <th scope="col">CPU</th>
              <th scope="col">RAM</th>
              <th scope="col">Port</th>
              <th scope="col">Uptime</th>
              <th scope="col">Status</th>
              <th scope="col" className="running-project-actions-heading">
                Actions
              </th>
            </tr>
          </thead>
          <tbody>
            {sampleRunningProjects.map((project) => (
              <tr key={project.name}>
                <td className="running-project-name">{project.name}</td>
                <td className="running-project-id">{project.containerId}</td>
                <td>{project.framework}</td>
                <td>{project.cpu}</td>
                <td>{project.memory}</td>
                <td>{project.port}</td>
                <td>{project.uptime}</td>
                <td>
                  <span className="running-project-status">
                    {project.status}
                  </span>
                </td>
                <td className="running-project-actions">
                  <button
                    className="running-project-restart"
                    type="button"
                    aria-label={`Restart ${project.name}`}
                    onClick={() => showPreviewNotice("Restart", project.name)}
                  >
                    <RotateCw size={11} aria-hidden="true" />
                    Restart
                  </button>
                  <button
                    className="running-project-stop"
                    type="button"
                    aria-label={`Stop ${project.name}`}
                    onClick={() => showPreviewNotice("Stop", project.name)}
                  >
                    <Square size={10} aria-hidden="true" />
                    Stop
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p className="running-projects-disclaimer">
        Sample resource values · Docker metrics and container controls are not
        connected.
      </p>
    </div>
  );
}
