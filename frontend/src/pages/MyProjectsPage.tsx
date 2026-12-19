import { useMemo, useState } from "react";
import {
  Code2,
  Grid2X2,
  MoreVertical,
  Play,
  Plus,
  RotateCw,
  Search,
  Square,
  Table2,
} from "lucide-react";
import {
  projectFrameworks,
  sampleMyProjects,
  type MyProject,
  type ProjectStatus,
} from "../mocks/myProjects";

type ProjectView = "grid" | "table";
type ProjectSort = "last-run" | "cpu" | "name";

interface MyProjectsPageProps {
  onImportRepository: () => void;
  onOpenProject: (projectName: string) => void;
  onNotice: (message: string) => void;
}

function ProjectStatusBadge({ status }: { status: ProjectStatus }) {
  return (
    <span
      className={`my-project-status${status === "Running" ? " is-running" : ""}`}
    >
      {status}
    </span>
  );
}

function ProjectActions({
  onNotice,
  project,
}: {
  onNotice: (message: string) => void;
  project: MyProject;
}) {
  return (
    <div className="my-project-actions">
      <button
        className="my-project-vscode"
        type="button"
        onClick={() =>
          onNotice(
            `VS Code integration isn't connected; ${project.name} was not opened.`,
          )
        }
      >
        <Code2 size={12} />
        VS Code
      </button>
      <span className="my-project-state-actions">
        {project.status === "Running" ? (
          <>
            <button
              className="my-project-icon-action"
              type="button"
              aria-label={`Restart ${project.name} container`}
              onClick={() =>
                onNotice(
                  `Restart is preview-only; ${project.name} was not restarted.`,
                )
              }
            >
              <RotateCw size={13} />
            </button>
            <button
              className="my-project-stop"
              type="button"
              onClick={() =>
                onNotice(
                  `Stop is preview-only; ${project.name} is still not connected to a container.`,
                )
              }
            >
              <Square size={11} />
              Stop
            </button>
          </>
        ) : (
          <button
            className="my-project-start"
            type="button"
            onClick={() =>
              onNotice(
                `Start is preview-only; ${project.name} is not connected to a container.`,
              )
            }
          >
            <Play size={11} />
            Start
          </button>
        )}
      </span>
    </div>
  );
}

function ProjectCard({
  onOpenProject,
  onNotice,
  project,
}: {
  onOpenProject: (projectName: string) => void;
  onNotice: (message: string) => void;
  project: MyProject;
}) {
  return (
    <article className="my-project-card">
      <div className="my-project-card-content">
        <div className="my-project-card-top">
          <div className="my-project-heading">
            <span className="my-project-avatar">{project.initials}</span>
            <div className="my-project-identity">
              <h2>
                <button
                  type="button"
                  onClick={() => onOpenProject(project.name)}
                >
                  {project.name}
                </button>
              </h2>
              <p>
                {project.repository} · {project.branch}
              </p>
            </div>
          </div>
          <div className="my-project-status-actions">
            <ProjectStatusBadge status={project.status} />
            <button
              className="my-project-more"
              type="button"
              aria-label={`More actions for ${project.name}`}
              onClick={() =>
                onNotice(
                  `Additional actions for ${project.name} are not connected in this preview.`,
                )
              }
            >
              <MoreVertical size={15} />
            </button>
          </div>
        </div>
        <p className="my-project-description">{project.description}</p>
        <div className="my-project-metrics">
          <div>
            <span>Localhost</span>
            <strong className={project.status === "Running" ? "is-live" : ""}>
              {project.port}
            </strong>
          </div>
          <div>
            <span>CPU / RAM</span>
            <strong>
              {project.cpuLabel} · {project.memoryLabel}
            </strong>
          </div>
          <div>
            <span>Last Run</span>
            <strong>{project.lastRun}</strong>
          </div>
        </div>
      </div>
      <footer className="my-project-card-footer">
        <ProjectActions onNotice={onNotice} project={project} />
      </footer>
    </article>
  );
}

function ProjectsTable({
  onOpenProject,
  onNotice,
  projects,
}: {
  onOpenProject: (projectName: string) => void;
  onNotice: (message: string) => void;
  projects: MyProject[];
}) {
  return (
    <div className="my-projects-table-wrap">
      <table className="my-projects-table">
        <thead>
          <tr>
            <th scope="col">Project</th>
            <th scope="col">Branch</th>
            <th scope="col">Status</th>
            <th scope="col">Port</th>
            <th scope="col">CPU / RAM</th>
            <th scope="col">Last Run</th>
            <th scope="col">Actions</th>
          </tr>
        </thead>
        <tbody>
          {projects.map((project) => (
            <tr key={project.name}>
              <td>
                <div className="my-project-table-name">
                  <span className="my-project-avatar">{project.initials}</span>
                  <span>
                    <strong>
                      <button
                        type="button"
                        onClick={() => onOpenProject(project.name)}
                      >
                        {project.name}
                      </button>
                    </strong>
                    <small>{project.repository}</small>
                  </span>
                </div>
              </td>
              <td>{project.branch}</td>
              <td>
                <ProjectStatusBadge status={project.status} />
              </td>
              <td>{project.port}</td>
              <td>
                {project.cpuLabel} · {project.memoryLabel}
              </td>
              <td>{project.lastRun}</td>
              <td>
                <ProjectActions onNotice={onNotice} project={project} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function MyProjectsPage({
  onImportRepository,
  onOpenProject,
  onNotice,
}: MyProjectsPageProps) {
  const [query, setQuery] = useState("");
  const [framework, setFramework] = useState("all");
  const [status, setStatus] = useState("all");
  const [sort, setSort] = useState<ProjectSort>("last-run");
  const [view, setView] = useState<ProjectView>("grid");

  const filteredProjects = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    const projects = sampleMyProjects.filter((project) => {
      const matchesQuery =
        !normalizedQuery ||
        `${project.name} ${project.repository} ${project.branch}`
          .toLowerCase()
          .includes(normalizedQuery);
      const matchesFramework =
        framework === "all" || project.framework === framework;
      const matchesStatus =
        status === "all" || project.status.toLowerCase() === status;

      return matchesQuery && matchesFramework && matchesStatus;
    });

    return projects.sort((left, right) => {
      if (sort === "name") return left.name.localeCompare(right.name);
      if (sort === "cpu") return right.cpu - left.cpu;
      return left.lastRunMinutes - right.lastRunMinutes;
    });
  }, [framework, query, sort, status]);

  return (
    <div className="my-projects-page">
      <header className="my-projects-heading">
        <div>
          <h1>My Projects</h1>
          <p>14 imported repositories · 4 active containers · sample data</p>
        </div>
        <div className="my-projects-heading-actions">
          <div
            className="project-view-switcher"
            role="tablist"
            aria-label="Project view"
          >
            <button
              className={view === "grid" ? "is-active" : ""}
              type="button"
              role="tab"
              aria-selected={view === "grid"}
              onClick={() => setView("grid")}
            >
              <Grid2X2 size={13} />
              Grid
            </button>
            <button
              className={view === "table" ? "is-active" : ""}
              type="button"
              role="tab"
              aria-selected={view === "table"}
              onClick={() => setView("table")}
            >
              <Table2 size={13} />
              Table
            </button>
          </div>
          <button
            className="my-projects-import-button"
            type="button"
            onClick={onImportRepository}
          >
            <Plus size={14} />
            Import Repo
          </button>
        </div>
      </header>

      <div className="my-projects-filters">
        <label className="my-project-search">
          <Search size={14} aria-hidden="true" />
          <input
            type="search"
            placeholder="Filter by repository name or owner..."
            aria-label="Filter by repository name or owner"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
        </label>
        <label className="visually-hidden" htmlFor="project-framework-filter">
          Framework filter
        </label>
        <select
          id="project-framework-filter"
          aria-label="Framework filter"
          value={framework}
          onChange={(event) => setFramework(event.target.value)}
        >
          <option value="all">All Frameworks</option>
          {projectFrameworks.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
        <label className="visually-hidden" htmlFor="project-status-filter">
          Status filter
        </label>
        <select
          id="project-status-filter"
          aria-label="Status filter"
          value={status}
          onChange={(event) => setStatus(event.target.value)}
        >
          <option value="all">All Statuses</option>
          <option value="running">Running</option>
          <option value="stopped">Stopped</option>
        </select>
        <label className="visually-hidden" htmlFor="project-sort">
          Sort projects
        </label>
        <select
          id="project-sort"
          aria-label="Sort projects"
          value={sort}
          onChange={(event) => {
            const value = event.target.value;
            if (value === "last-run" || value === "cpu" || value === "name") {
              setSort(value);
            }
          }}
        >
          <option value="last-run">Sort: Last Run</option>
          <option value="cpu">Sort: CPU Usage</option>
          <option value="name">Sort: Name</option>
        </select>
      </div>

      {filteredProjects.length > 0 ? (
        view === "grid" ? (
          <section className="my-projects-grid" aria-label="Project list">
            {filteredProjects.map((project) => (
              <ProjectCard
                key={project.name}
                onOpenProject={onOpenProject}
                onNotice={onNotice}
                project={project}
              />
            ))}
          </section>
        ) : (
          <ProjectsTable
            onOpenProject={onOpenProject}
            onNotice={onNotice}
            projects={filteredProjects}
          />
        )
      ) : (
        <div className="my-projects-empty" role="status">
          No sample projects match these filters.
        </div>
      )}
    </div>
  );
}
