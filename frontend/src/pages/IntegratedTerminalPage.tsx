import { useEffect, useMemo, useRef, useState } from "react";
import { Copy, Download, Plus, Search, Trash2 } from "lucide-react";
import {
  sampleTerminalSessions,
  terminalProjects,
  type TerminalLogEntry,
  type TerminalSession,
} from "../mocks/integratedTerminal";

type TerminalFilter = "runtime" | "build" | "errors";

interface IntegratedTerminalPageProps {
  onNotice: (message: string) => void;
  projectName: string;
}

function formatTerminalEntry(entry: TerminalLogEntry) {
  return `${entry.timestamp}  [${entry.category}] ${entry.message}`;
}

export default function IntegratedTerminalPage({
  onNotice,
  projectName,
}: IntegratedTerminalPageProps) {
  const [selectedProjectName, setSelectedProjectName] = useState(projectName);
  const [sessions, setSessions] = useState(sampleTerminalSessions);
  const [activeSessionId, setActiveSessionId] = useState("shell");
  const [filter, setFilter] = useState<TerminalFilter>("runtime");
  const [query, setQuery] = useState("");
  const [autoScroll, setAutoScroll] = useState(true);
  const outputRef = useRef<HTMLDivElement>(null);

  const activeSession =
    sessions.find((session) => session.id === activeSessionId) ?? sessions[0];
  const selectedProject =
    terminalProjects.find((project) => project.name === selectedProjectName) ??
    terminalProjects[0];
  const errorCount = activeSession.entries.filter(
    (entry) => entry.tone === "error",
  ).length;

  const visibleEntries = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return activeSession.entries.filter((entry) => {
      const matchesFilter =
        filter === "errors" ? entry.tone === "error" : entry.stream === filter;
      const matchesQuery =
        !normalizedQuery ||
        `${entry.timestamp} ${entry.category} ${entry.message}`
          .toLowerCase()
          .includes(normalizedQuery);
      return matchesFilter && matchesQuery;
    });
  }, [activeSession.entries, filter, query]);

  useEffect(() => {
    if (autoScroll && outputRef.current) {
      outputRef.current.scrollTop = outputRef.current.scrollHeight;
    }
  }, [activeSessionId, autoScroll, visibleEntries]);

  function updateActiveEntries(
    update: (entries: TerminalLogEntry[]) => TerminalLogEntry[],
  ) {
    setSessions((currentSessions) =>
      currentSessions.map((session) =>
        session.id === activeSessionId
          ? { ...session, entries: update(session.entries) }
          : session,
      ),
    );
  }

  function getVisibleLogText() {
    return visibleEntries.map(formatTerminalEntry).join("\n");
  }

  async function copyLogs() {
    try {
      await navigator.clipboard.writeText(getVisibleLogText());
      onNotice("Sample terminal output copied to the clipboard.");
    } catch {
      onNotice("Could not copy sample output. Clipboard access was denied.");
    }
  }

  function downloadLogs() {
    const blob = new Blob([getVisibleLogText()], {
      type: "text/plain;charset=utf-8",
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `${activeSession.id}-sample-logs.txt`;
    link.click();
    window.setTimeout(() => URL.revokeObjectURL(url), 0);
    onNotice("Sample terminal output downloaded; no live logs were accessed.");
  }

  function addTerminal() {
    const nextIndex =
      sessions.filter((session) => session.id.startsWith("shell-")).length + 1;
    const session: TerminalSession = {
      id: `shell-${nextIndex}`,
      label: `shell ${nextIndex}`,
      projectName: selectedProject.name,
      containerId: selectedProject.containerId,
      entries: [],
    };
    setSessions((currentSessions) => [...currentSessions, session]);
    setActiveSessionId(session.id);
    setFilter("runtime");
    setQuery("");
  }

  function selectProject(name: string) {
    const project =
      terminalProjects.find((item) => item.name === name) ??
      terminalProjects[0];
    setSelectedProjectName(project.name);
    const projectSession = sessions.find(
      (session) => session.projectName === project.name,
    );

    if (projectSession) {
      setActiveSessionId(projectSession.id);
      setFilter("runtime");
      setQuery("");
      return;
    }

    const session: TerminalSession = {
      id: `shell-${project.containerId}`,
      label: `shell: ${project.containerId}`,
      projectName: project.name,
      containerId: project.containerId,
      entries: [],
    };
    setSessions((currentSessions) => [...currentSessions, session]);
    setActiveSessionId(session.id);
    setFilter("runtime");
    setQuery("");
  }

  return (
    <div className="integrated-terminal-page">
      <header className="integrated-terminal-heading">
        <div className="integrated-terminal-title">
          <h1>Integrated Terminal</h1>
          <label className="terminal-project-picker">
            <span className="visually-hidden">Select project</span>
            <select
              aria-label="Select project"
              value={selectedProject.name}
              onChange={(event) => selectProject(event.target.value)}
            >
              {terminalProjects.map((project) => (
                <option key={project.name} value={project.name}>
                  {project.name} ({project.containerId})
                </option>
              ))}
            </select>
          </label>
        </div>
        <span className="terminal-sample-label">
          Sample output · command execution unavailable
        </span>
        <div className="integrated-terminal-actions">
          <button type="button" onClick={copyLogs}>
            <Copy size={13} aria-hidden="true" />
            Copy Logs
          </button>
          <button type="button" onClick={downloadLogs}>
            <Download size={13} aria-hidden="true" />
            Download
          </button>
          <button
            type="button"
            onClick={() => {
              updateActiveEntries(() => []);
              onNotice("Visible sample terminal output was cleared.");
            }}
          >
            <Trash2 size={13} aria-hidden="true" />
            Clear
          </button>
        </div>
      </header>

      <section
        className="integrated-terminal-panel"
        aria-label="Integrated terminal sample output"
      >
        <header className="integrated-terminal-toolbar">
          <div
            className="terminal-session-tabs"
            role="tablist"
            aria-label="Terminal sessions"
          >
            {sessions.map((session) => (
              <button
                className={`terminal-session-tab${session.id === activeSessionId ? " is-active" : ""}`}
                key={session.id}
                type="button"
                role="tab"
                aria-selected={session.id === activeSessionId}
                onClick={() => {
                  setActiveSessionId(session.id);
                  setSelectedProjectName(session.projectName);
                }}
              >
                {session.id === activeSessionId && (
                  <span
                    className="terminal-session-status"
                    aria-hidden="true"
                  />
                )}
                {session.label}
              </button>
            ))}
            <button
              className="terminal-new-session"
              type="button"
              aria-label="New terminal tab"
              onClick={addTerminal}
            >
              <Plus size={14} aria-hidden="true" />
            </button>
          </div>

          <div className="terminal-log-controls">
            <div
              className="terminal-log-filters"
              role="group"
              aria-label="Log stream"
            >
              {(["runtime", "build", "errors"] as const).map((stream) => (
                <button
                  className={filter === stream ? "is-active" : ""}
                  key={stream}
                  type="button"
                  aria-pressed={filter === stream}
                  onClick={() => setFilter(stream)}
                >
                  {stream === "errors"
                    ? `Errors (${errorCount})`
                    : stream[0].toUpperCase() + stream.slice(1)}
                </button>
              ))}
            </div>
            <label className="terminal-log-search">
              <Search size={12} aria-hidden="true" />
              <input
                type="search"
                placeholder="Search logs..."
                aria-label="Search logs"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
              />
            </label>
            <button
              className={`terminal-autoscroll${autoScroll ? " is-active" : ""}`}
              type="button"
              aria-pressed={autoScroll}
              onClick={() => setAutoScroll((enabled) => !enabled)}
            >
              Auto-scroll: {autoScroll ? "ON" : "OFF"}
            </button>
          </div>
        </header>

        <div
          className="terminal-output-scroll"
          ref={outputRef}
          aria-live="polite"
        >
          <pre className="terminal-output">
            {visibleEntries.map((entry) => (
              <span className="terminal-log-line" key={entry.timestamp}>
                <span className="terminal-log-timestamp">
                  {entry.timestamp}
                </span>{" "}
                <span className={`terminal-log-category is-${entry.tone}`}>
                  [{entry.category}]
                </span>{" "}
                <span>{entry.message}</span>
                {"\n"}
              </span>
            ))}
            {visibleEntries.length === 0 && (
              <span className="terminal-empty-output" role="status">
                {activeSession.entries.length === 0
                  ? "This terminal tab has no sample output."
                  : "No sample logs match the current filters."}
              </span>
            )}
          </pre>
          <div
            className="terminal-command-prompt"
            aria-label="Sample command prompt, disabled"
          >
            <span>{`root@${activeSession.containerId}:/app#`}</span>
            <span className="terminal-prompt-cursor" aria-hidden="true">
              _
            </span>
            <span className="terminal-prompt-disabled">read-only preview</span>
          </div>
        </div>
      </section>
    </div>
  );
}
