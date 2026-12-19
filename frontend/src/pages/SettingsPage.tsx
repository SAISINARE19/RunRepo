import { useEffect, useRef, useState } from "react";
import {
  settingsCategories,
  settingsDefaults,
  settingsOptions,
  type SettingsCategoryId,
} from "../mocks/settings";
import type { ThemeMode } from "../types/theme";

interface SettingsPageProps {
  onNotice: (message: string) => void;
  onThemeChange: (theme: ThemeMode) => void;
  theme: ThemeMode;
}

export default function SettingsPage({
  onNotice,
  onThemeChange,
  theme,
}: SettingsPageProps) {
  const [activeCategory, setActiveCategory] =
    useState<SettingsCategoryId>("appearance");
  const [glassIntensity, setGlassIntensity] = useState<string>(
    settingsDefaults.glassIntensity,
  );
  const [projectDirectory, setProjectDirectory] = useState<string>(
    settingsDefaults.projectDirectory,
  );
  const [runtime, setRuntime] = useState<string>(settingsDefaults.runtime);
  const [maxCpu, setMaxCpu] = useState<string>(settingsDefaults.maxCpu);
  const [maxMemory, setMaxMemory] = useState<string>(
    settingsDefaults.maxMemory,
  );
  const [autoCleanup, setAutoCleanup] = useState<boolean>(
    settingsDefaults.autoCleanup,
  );
  const [reduceMotion, setReduceMotion] = useState(
    () => window.localStorage.getItem("reporun-reduce-motion") === "true",
  );
  const appearanceRef = useRef<HTMLElement>(null);
  const workspaceRef = useRef<HTMLElement>(null);
  const aboutRef = useRef<HTMLElement>(null);

  useEffect(() => {
    document.documentElement.classList.toggle("reduce-motion", reduceMotion);
    window.localStorage.setItem("reporun-reduce-motion", String(reduceMotion));
  }, [reduceMotion]);

  function selectCategory(
    id: SettingsCategoryId,
    target: "appearance" | "workspace" | "about" | null,
    label: string,
  ) {
    if (!target) {
      onNotice(`${label} settings are not included in this screen preview.`);
      return;
    }

    setActiveCategory(id);
    const section =
      target === "appearance"
        ? appearanceRef.current
        : target === "workspace"
          ? workspaceRef.current
          : aboutRef.current;
    section?.scrollIntoView?.({ behavior: reduceMotion ? "auto" : "smooth" });
  }

  function resetDefaults() {
    setGlassIntensity(settingsDefaults.glassIntensity);
    setProjectDirectory(settingsDefaults.projectDirectory);
    setRuntime(settingsDefaults.runtime);
    setMaxCpu(settingsDefaults.maxCpu);
    setMaxMemory(settingsDefaults.maxMemory);
    setAutoCleanup(settingsDefaults.autoCleanup);
    setReduceMotion(false);
    onThemeChange("system");
    onNotice(
      "Settings reset in this preview; Docker and system configuration were not changed.",
    );
  }

  return (
    <div className="settings-page">
      <header className="settings-heading">
        <div>
          <h1>Settings</h1>
          <p>
            Customize appearance, Docker runtime defaults, resource limits, and
            AI providers
          </p>
        </div>
        <button
          className="settings-reset-button"
          type="button"
          onClick={resetDefaults}
        >
          Reset to Defaults
        </button>
      </header>

      <div className="settings-layout">
        <nav className="settings-categories" aria-label="Settings categories">
          {settingsCategories.map((category) => (
            <button
              className={
                activeCategory === category.id ? "is-active" : undefined
              }
              type="button"
              key={category.id}
              aria-current={
                activeCategory === category.id ? "location" : undefined
              }
              onClick={() =>
                selectCategory(category.id, category.target, category.label)
              }
            >
              {category.label}
            </button>
          ))}
        </nav>

        <div className="settings-content">
          <section
            className="settings-card settings-appearance-card"
            aria-labelledby="settings-appearance-heading"
            ref={appearanceRef}
          >
            <h2 id="settings-appearance-heading">Appearance</h2>
            <div className="settings-row">
              <div>
                <h3>Theme</h3>
                <p>
                  Choose Light, Dark, or follow your macOS/Windows system theme
                </p>
              </div>
              <div
                className="settings-theme-options"
                role="group"
                aria-label="Appearance theme"
              >
                {(["light", "dark", "system"] as const).map((mode) => (
                  <button
                    className={theme === mode ? "is-active" : undefined}
                    type="button"
                    key={mode}
                    aria-pressed={theme === mode}
                    onClick={() => onThemeChange(mode)}
                  >
                    {mode[0].toUpperCase() + mode.slice(1)}
                  </button>
                ))}
              </div>
            </div>
            <div className="settings-row">
              <div>
                <h3>Glass Effect Intensity</h3>
                <p>
                  Adjust backdrop blur and translucency across cards and
                  overlays
                </p>
              </div>
              <select
                aria-label="Glass Effect Intensity"
                value={glassIntensity}
                onChange={(event) => setGlassIntensity(event.target.value)}
              >
                {settingsOptions.glassIntensity.map((option) => (
                  <option key={option}>{option}</option>
                ))}
              </select>
            </div>
            <div className="settings-row">
              <div>
                <h3>Reduce Motion</h3>
                <p>Minimize panel transitions and ambient glow animations</p>
              </div>
              <input
                aria-label="Reduce Motion"
                type="checkbox"
                checked={reduceMotion}
                onChange={(event) => setReduceMotion(event.target.checked)}
              />
            </div>
          </section>

          <section
            className="settings-card settings-workspace-card"
            aria-labelledby="settings-workspace-heading"
            ref={workspaceRef}
          >
            <h2 id="settings-workspace-heading">
              Workspace &amp; Resource Limits
            </h2>
            <div className="settings-fields">
              <label>
                <span>Default Project Directory</span>
                <input
                  type="text"
                  value={projectDirectory}
                  onChange={(event) => setProjectDirectory(event.target.value)}
                />
              </label>
              <label>
                <span>Default Runtime</span>
                <select
                  value={runtime}
                  onChange={(event) => setRuntime(event.target.value)}
                >
                  {settingsOptions.runtime.map((option) => (
                    <option key={option}>{option}</option>
                  ))}
                </select>
              </label>
              <label>
                <span>Max CPU per Container</span>
                <select
                  value={maxCpu}
                  onChange={(event) => setMaxCpu(event.target.value)}
                >
                  {settingsOptions.maxCpu.map((option) => (
                    <option key={option}>{option}</option>
                  ))}
                </select>
              </label>
              <label>
                <span>Max Memory per Container</span>
                <select
                  value={maxMemory}
                  onChange={(event) => setMaxMemory(event.target.value)}
                >
                  {settingsOptions.maxMemory.map((option) => (
                    <option key={option}>{option}</option>
                  ))}
                </select>
              </label>
            </div>
            <div className="settings-row settings-cleanup-row">
              <div>
                <h3>Auto-cleanup unused images</h3>
                <p>
                  Automatically prune dangling images and build cache older than
                  14 days
                </p>
              </div>
              <input
                aria-label="Auto-cleanup unused images"
                type="checkbox"
                checked={autoCleanup}
                onChange={(event) => setAutoCleanup(event.target.checked)}
              />
            </div>
          </section>

          <section
            className="settings-card settings-about-card"
            aria-labelledby="settings-about-heading"
            ref={aboutRef}
          >
            <div>
              <h2 id="settings-about-heading">About RepoRun</h2>
              <p>
                Version <code>v1.4.2</code> · Open-source MIT License · Up to
                date
              </p>
            </div>
            <button
              type="button"
              onClick={() =>
                onNotice(
                  "Check for Updates is preview-only; no update service was contacted.",
                )
              }
            >
              Check for Updates
            </button>
          </section>
          <p className="settings-preview-note">
            Sample settings · Only theme and reduced motion affect this preview;
            other preferences are not applied to Docker or system configuration.
          </p>
        </div>
      </div>
    </div>
  );
}
