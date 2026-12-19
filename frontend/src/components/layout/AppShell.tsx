import { useEffect, useRef, useState } from "react";
import {
  BookOpen,
  Box,
  Bell,
  Command,
  Folder,
  FolderGit2,
  Github,
  Globe,
  KeyRound,
  LayoutDashboard,
  Minus,
  PanelLeftClose,
  PanelLeftOpen,
  PlayCircle,
  PlusCircle,
  Search,
  Settings,
  ShieldCheck,
  Sparkles,
  Square,
  SunMoon,
  Terminal,
  TerminalSquare,
  X,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import {
  commandPaletteNavigation,
  commandPaletteQuickActions,
  commandPaletteRunningProjects,
} from "../../mocks/commandPalette";
import type { ThemeMode } from "../../types/theme";

interface AppShellProps {
  activePage:
    | "overview"
    | "new-project"
    | "build-progress"
    | "my-projects"
    | "project-workspace"
    | "live-preview"
    | "terminal"
    | "ai-fix"
    | "environment-variables"
    | "running-projects"
    | "security-scanner"
    | "containers-storage"
    | "cli-integrations"
    | "settings";
  children: (openPalette: () => void) => React.ReactNode;
  notice: string;
  onNavigate: (
    page:
      | "overview"
      | "new-project"
      | "my-projects"
      | "live-preview"
      | "terminal"
      | "ai-fix"
      | "environment-variables"
      | "running-projects"
      | "security-scanner"
      | "containers-storage"
      | "cli-integrations"
      | "settings",
  ) => void;
  onNotice: (message: string) => void;
  onThemeChange: (theme: ThemeMode) => void;
  theme: ThemeMode;
}

interface NavigationItem {
  label: string;
  icon: LucideIcon;
  badge?: string;
}

const navigationGroups: { title: string; items: NavigationItem[] }[] = [
  {
    title: "Workspace",
    items: [
      { label: "Overview", icon: LayoutDashboard },
      { label: "New Project", icon: PlusCircle },
      { label: "My Projects", icon: FolderGit2 },
      { label: "Running Projects", icon: PlayCircle, badge: "4" },
      { label: "Live Preview", icon: Globe },
    ],
  },
  {
    title: "Developer Tools",
    items: [
      { label: "Terminal", icon: TerminalSquare },
      { label: "AI Auto Fix", icon: Sparkles },
      { label: "Environment Variables", icon: KeyRound },
      { label: "Security Scanner", icon: ShieldCheck },
      { label: "Containers", icon: Box },
      { label: "CLI", icon: Command },
    ],
  },
  {
    title: "Preferences",
    items: [
      { label: "Settings", icon: Settings },
      { label: "Documentation", icon: BookOpen },
      { label: "GitHub Repository", icon: Github },
    ],
  },
];

const themeModes: ThemeMode[] = ["light", "dark", "system"];

function ThemeSwitcher({
  theme,
  onThemeChange,
}: {
  theme: ThemeMode;
  onThemeChange: (theme: ThemeMode) => void;
}) {
  return (
    <div className="theme-switcher" role="group" aria-label="Theme">
      {themeModes.map((mode) => (
        <button
          className={`theme-option${theme === mode ? " is-active" : ""}`}
          type="button"
          key={mode}
          aria-pressed={theme === mode}
          onClick={() => onThemeChange(mode)}
        >
          {mode[0].toUpperCase() + mode.slice(1)}
        </button>
      ))}
    </div>
  );
}

function WindowControls() {
  return (
    <div className="window-controls">
      <button
        className="window-control"
        type="button"
        aria-label="Minimize window"
        onClick={() => window.repoRunWindow?.minimize()}
      >
        <Minus size={14} />
      </button>
      <button
        className="window-control"
        type="button"
        aria-label="Toggle maximize"
        onClick={() => window.repoRunWindow?.toggleMaximize()}
      >
        <Square size={12} />
      </button>
      <button
        className="window-control close-control"
        type="button"
        aria-label="Close window"
        onClick={() => window.repoRunWindow?.close()}
      >
        <X size={14} />
      </button>
    </div>
  );
}

function Sidebar({
  activePage,
  collapsed,
  onCollapse,
  onNavigate,
  onNotice,
}: {
  activePage:
    | "overview"
    | "new-project"
    | "build-progress"
    | "my-projects"
    | "project-workspace"
    | "live-preview"
    | "terminal"
    | "ai-fix"
    | "environment-variables"
    | "running-projects"
    | "security-scanner"
    | "containers-storage"
    | "cli-integrations"
    | "settings";
  collapsed: boolean;
  onCollapse: () => void;
  onNavigate: (
    page:
      | "overview"
      | "new-project"
      | "my-projects"
      | "live-preview"
      | "terminal"
      | "ai-fix"
      | "environment-variables"
      | "running-projects"
      | "security-scanner"
      | "containers-storage"
      | "cli-integrations"
      | "settings",
  ) => void;
  onNotice: (message: string) => void;
}) {
  return (
    <aside className={`sidebar${collapsed ? " is-collapsed" : ""}`}>
      <nav className="sidebar-nav" aria-label="Main navigation">
        {navigationGroups.map((group) => (
          <div className="sidebar-group" key={group.title}>
            <p className="sidebar-group-title">{group.title}</p>
            <div className="sidebar-group-items">
              {group.items.map(({ label, icon: Icon, badge }) => {
                const isOverview = label === "Overview";
                const isNewProject = label === "New Project";
                const isMyProjects = label === "My Projects";
                const isLivePreview = label === "Live Preview";
                const isTerminal = label === "Terminal";
                const isAiAutoFix = label === "AI Auto Fix";
                const isEnvironmentVariables =
                  label === "Environment Variables";
                const isRunningProjects = label === "Running Projects";
                const isSecurityScanner = label === "Security Scanner";
                const isContainersStorage = label === "Containers";
                const isCliIntegrations = label === "CLI";
                const isSettings = label === "Settings";
                const isActive =
                  (isOverview && activePage === "overview") ||
                  (isNewProject &&
                    (activePage === "new-project" ||
                      activePage === "build-progress")) ||
                  (isMyProjects &&
                    (activePage === "my-projects" ||
                      activePage === "project-workspace")) ||
                  (isLivePreview && activePage === "live-preview") ||
                  (isTerminal && activePage === "terminal") ||
                  (isAiAutoFix && activePage === "ai-fix") ||
                  (isEnvironmentVariables &&
                    activePage === "environment-variables") ||
                  (isRunningProjects && activePage === "running-projects") ||
                  (isSecurityScanner && activePage === "security-scanner") ||
                  (isContainersStorage &&
                    activePage === "containers-storage") ||
                  (isCliIntegrations && activePage === "cli-integrations") ||
                  (isSettings && activePage === "settings");
                return (
                  <button
                    className={`sidebar-item${isActive ? " is-active" : ""}`}
                    type="button"
                    key={label}
                    aria-current={isActive ? "page" : undefined}
                    aria-label={
                      collapsed
                        ? label
                        : badge
                          ? `${label} ${badge}`
                          : undefined
                    }
                    title={collapsed ? label : undefined}
                    onClick={() => {
                      if (
                        isOverview ||
                        isNewProject ||
                        isMyProjects ||
                        isLivePreview ||
                        isTerminal ||
                        isAiAutoFix ||
                        isEnvironmentVariables ||
                        isRunningProjects ||
                        isSecurityScanner ||
                        isContainersStorage ||
                        isCliIntegrations ||
                        isSettings
                      ) {
                        onNavigate(
                          isOverview
                            ? "overview"
                            : isNewProject
                              ? "new-project"
                              : isMyProjects
                                ? "my-projects"
                                : isLivePreview
                                  ? "live-preview"
                                  : isTerminal
                                    ? "terminal"
                                    : isAiAutoFix
                                      ? "ai-fix"
                                      : isEnvironmentVariables
                                        ? "environment-variables"
                                        : isRunningProjects
                                          ? "running-projects"
                                          : isSecurityScanner
                                            ? "security-scanner"
                                            : isContainersStorage
                                              ? "containers-storage"
                                              : isCliIntegrations
                                                ? "cli-integrations"
                                                : "settings",
                        );
                      } else {
                        onNotice(
                          `${label} isn't included in this screen preview.`,
                        );
                      }
                    }}
                  >
                    <Icon size={15} aria-hidden="true" />
                    <span className="sidebar-item-label">{label}</span>
                    {badge && (
                      <span className="sidebar-item-badge">{badge}</span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </nav>

      <div className="sidebar-footer">
        <div className="docker-preview">
          <span className="docker-preview-dot" aria-hidden="true" />
          <span className="docker-preview-label">
            {collapsed ? "Preview" : "Docker status · preview"}
          </span>
          {!collapsed && <span className="docker-preview-version">v1.4.2</span>}
        </div>
        <button
          className="collapse-sidebar"
          type="button"
          aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          onClick={onCollapse}
        >
          <span>{collapsed ? "Expand sidebar" : "Collapse sidebar"}</span>
          {collapsed ? (
            <PanelLeftOpen size={14} />
          ) : (
            <PanelLeftClose size={14} />
          )}
        </button>
      </div>
    </aside>
  );
}

function CommandPalette({
  onClose,
  onNavigate,
  onNotice,
  onThemeChange,
  theme,
}: {
  onClose: () => void;
  onNavigate: (
    page:
      | "overview"
      | "new-project"
      | "my-projects"
      | "live-preview"
      | "terminal"
      | "ai-fix"
      | "environment-variables"
      | "running-projects"
      | "security-scanner"
      | "containers-storage"
      | "cli-integrations"
      | "settings",
  ) => void;
  onNotice: (message: string) => void;
  onThemeChange: (theme: ThemeMode) => void;
  theme: ThemeMode;
}) {
  const [query, setQuery] = useState("");
  const [highlightedIndex, setHighlightedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const normalizedQuery = query.trim().toLowerCase();
  const matchingQuickActions = commandPaletteQuickActions.filter((action) =>
    action.label.toLowerCase().includes(normalizedQuery),
  );
  const matchingRunningProjects = commandPaletteRunningProjects.filter(
    (project) =>
      project.name.toLowerCase().includes(normalizedQuery) ||
      project.port.includes(normalizedQuery),
  );
  const matchingNavigation = commandPaletteNavigation.filter((item) =>
    `${item.label} ${item.detail}`.toLowerCase().includes(normalizedQuery),
  );

  const visibleItems = [
    ...matchingQuickActions.map((item) => ({
      kind: "quick" as const,
      id: item.id,
      label: item.label,
    })),
    ...matchingRunningProjects.map((item) => ({
      kind: "project" as const,
      id: item.id,
      label: item.name,
    })),
    ...matchingNavigation.map((item) => ({
      kind: "navigation" as const,
      id: item.id,
      label: item.label,
    })),
  ];
  const safeHighlightedIndex =
    visibleItems.length === 0
      ? 0
      : Math.min(highlightedIndex, visibleItems.length - 1);

  useEffect(() => {
    setHighlightedIndex(0);
  }, [normalizedQuery]);

  function executeItem(item: (typeof visibleItems)[number] | undefined) {
    if (!item) return;

    if (item.kind === "quick") {
      if (item.id === "import") {
        onNavigate("new-project");
      } else if (item.id === "preview") {
        onNavigate("live-preview");
      } else if (item.id === "ai-fix") {
        onNavigate("ai-fix");
      } else if (item.id === "theme") {
        const nextTheme: ThemeMode =
          theme === "light" ? "dark" : theme === "dark" ? "system" : "light";
        onThemeChange(nextTheme);
        onNotice(`Theme switched to ${nextTheme}.`);
      }
    } else if (item.kind === "project") {
      onNotice(`${item.label} is a running sample project.`);
    } else if (item.id === "containers") {
      onNavigate("containers-storage");
    } else if (item.id === "environment") {
      onNavigate("environment-variables");
    }
    onClose();
  }

  function handleSearchKeyDown(event: React.KeyboardEvent<HTMLInputElement>) {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setHighlightedIndex((index) =>
        visibleItems.length === 0 ? 0 : (index + 1) % visibleItems.length,
      );
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setHighlightedIndex((index) =>
        visibleItems.length === 0
          ? 0
          : (index - 1 + visibleItems.length) % visibleItems.length,
      );
    } else if (event.key === "Enter") {
      event.preventDefault();
      if (event.metaKey || event.ctrlKey) {
        if (visibleItems.length > 0) {
          onNotice(
            `${visibleItems[safeHighlightedIndex].label} would run in the terminal; no command was executed.`,
          );
          onClose();
        }
        return;
      }
      if (visibleItems.length > 0) {
        executeItem(visibleItems[safeHighlightedIndex]);
      } else if (/^https?:\/\/|^github\.com\//i.test(query.trim())) {
        onNavigate("new-project");
        onNotice("GitHub URL opened in the preview import flow.");
        onClose();
      }
    }
  }

  let highlightedOffset = 0;

  return (
    <div
      className="palette-backdrop"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <section
        className="command-palette"
        role="dialog"
        aria-modal="true"
        aria-label="Command Palette"
      >
        <div className="palette-search">
          <Search size={16} aria-hidden="true" />
          <input
            ref={inputRef}
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            onKeyDown={handleSearchKeyDown}
            placeholder="Search projects, commands, containers, or paste a GitHub URL..."
            aria-label="Search projects, commands, containers, or paste a GitHub URL"
          />
          <button type="button" onClick={onClose} aria-label="Close search">
            Esc
          </button>
        </div>
        <div className="palette-results">
          {matchingQuickActions.length > 0 && (
            <div className="palette-result-group">
              <p>Quick Actions</p>
              {matchingQuickActions.map((action) => {
                const currentIndex = highlightedOffset++;
                const Icon =
                  action.icon === "plus"
                    ? PlusCircle
                    : action.icon === "globe"
                      ? Globe
                      : action.icon === "sparkles"
                        ? Sparkles
                        : SunMoon;
                return (
                  <button
                    type="button"
                    className={`palette-result${currentIndex === safeHighlightedIndex ? " is-highlighted" : ""}`}
                    key={action.id}
                    onClick={() =>
                      executeItem({
                        kind: "quick",
                        id: action.id,
                        label: action.label,
                      })
                    }
                  >
                    <Icon
                      size={14}
                      aria-hidden="true"
                      className={
                        action.icon === "sparkles"
                          ? "palette-result-icon is-secondary"
                          : undefined
                      }
                    />
                    <span>{action.label}</span>
                    <kbd>{action.shortcut}</kbd>
                  </button>
                );
              })}
            </div>
          )}
          {matchingRunningProjects.length > 0 && (
            <div className="palette-result-group">
              <p>Running Projects</p>
              {matchingRunningProjects.map((project) => {
                const currentIndex = highlightedOffset++;
                return (
                  <button
                    type="button"
                    className={`palette-result palette-project-result${currentIndex === safeHighlightedIndex ? " is-highlighted" : ""}`}
                    key={project.id}
                    onClick={() =>
                      executeItem({
                        kind: "project",
                        id: project.id,
                        label: project.name,
                      })
                    }
                  >
                    <i className="palette-running-dot" aria-hidden="true" />
                    <span>{project.name}</span>
                    <span className="palette-result-hint">
                      {project.port} · Running
                    </span>
                  </button>
                );
              })}
            </div>
          )}
          {matchingNavigation.length > 0 && (
            <div className="palette-result-group">
              <p>Navigation</p>
              {matchingNavigation.map((item) => {
                const currentIndex = highlightedOffset++;
                const Icon = item.icon === "box" ? Box : KeyRound;
                return (
                  <button
                    type="button"
                    className={`palette-result${currentIndex === safeHighlightedIndex ? " is-highlighted" : ""}`}
                    key={item.id}
                    onClick={() => {
                      executeItem({
                        kind: "navigation",
                        id: item.id,
                        label: item.label,
                      });
                    }}
                  >
                    <Icon size={14} aria-hidden="true" />
                    <span>{item.label}</span>
                    <span className="palette-result-hint">{item.detail}</span>
                  </button>
                );
              })}
            </div>
          )}
          {visibleItems.length === 0 && (
            <p className="palette-empty">
              No matching projects, commands, containers, or navigation items.
            </p>
          )}
        </div>
        <footer className="palette-footer">
          <div className="palette-footer-hints">
            <span>
              <kbd>↑↓</kbd> Navigate
            </span>
            <span>
              <kbd>↵</kbd> Open
            </span>
            <span>
              <kbd>⌘↵</kbd> Run in Terminal
            </span>
          </div>
          <span>RepoRun Command Palette</span>
        </footer>
      </section>
    </div>
  );
}

export default function AppShell({
  activePage,
  children,
  onNavigate,
  notice,
  onNotice,
  onThemeChange,
  theme,
}: AppShellProps) {
  const [collapsed, setCollapsed] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);

  useEffect(() => {
    function handleKeyboard(event: KeyboardEvent) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setPaletteOpen(true);
      } else if (event.key === "Escape") {
        setPaletteOpen(false);
      }
    }

    window.addEventListener("keydown", handleKeyboard);
    return () => window.removeEventListener("keydown", handleKeyboard);
  }, []);

  return (
    <div className="app-shell workspace-shell">
      <header className="titlebar workspace-titlebar">
        <div className="workspace-brand">
          <div className="brand">
            <span className="brand-mark" aria-hidden="true">
              <Terminal size={15} strokeWidth={2.2} />
            </span>
            <span className="brand-name">RepoRun</span>
          </div>
          <span className="titlebar-divider">/</span>
          <span className="workspace-badge">
            <Folder size={13} aria-hidden="true" />
            default-workspace
          </span>
        </div>

        <button
          className="global-search-trigger"
          type="button"
          onClick={() => setPaletteOpen(true)}
          aria-label="Search projects, containers, or commands"
        >
          <span>
            <Search size={14} aria-hidden="true" />
            <span className="global-search-placeholder">
              Search projects, containers, or commands...
            </span>
          </span>
          <kbd>⌘K</kbd>
        </button>

        <div className="workspace-titlebar-actions">
          <button
            className="notification-button"
            type="button"
            aria-label="Notifications"
            onClick={() => onNotice("Notifications are preview-only.")}
          >
            <Bell size={15} />
            <span aria-hidden="true" />
          </button>
          <ThemeSwitcher theme={theme} onThemeChange={onThemeChange} />
          <WindowControls />
        </div>
      </header>

      <div className="workspace-body">
        <Sidebar
          activePage={activePage}
          collapsed={collapsed}
          onCollapse={() => setCollapsed((value) => !value)}
          onNavigate={onNavigate}
          onNotice={onNotice}
        />
        <main
          className={`workspace-main${activePage === "live-preview" ? " is-live-preview" : ""}${activePage === "terminal" ? " is-terminal" : ""}${activePage === "ai-fix" ? " is-ai-fix" : ""}${activePage === "environment-variables" ? " is-environment-variables" : ""}${activePage === "running-projects" ? " is-running-projects" : ""}${activePage === "security-scanner" ? " is-security-scanner" : ""}${activePage === "containers-storage" ? " is-containers-storage" : ""}${activePage === "cli-integrations" ? " is-cli-integrations" : ""}${activePage === "settings" ? " is-settings" : ""}`}
        >
          {notice && (
            <div className="workspace-notice" role="status">
              <span>{notice}</span>
              <button
                type="button"
                aria-label="Dismiss message"
                onClick={() => onNotice("")}
              >
                <X size={14} />
              </button>
            </div>
          )}
          {children(() => setPaletteOpen(true))}
        </main>
      </div>

      {paletteOpen && (
        <CommandPalette
          onClose={() => setPaletteOpen(false)}
          onNavigate={onNavigate}
          onNotice={onNotice}
          onThemeChange={onThemeChange}
          theme={theme}
        />
      )}
    </div>
  );
}
