import { useState } from "react";
import {
  Activity,
  ArrowRight,
  Box,
  Download,
  GitBranch,
  Minus,
  Square,
  Terminal,
  X,
} from "lucide-react";
import { systemRequirementSamples } from "../mocks/systemRequirements";
import type { ThemeMode } from "../types/theme";

const themeModes: ThemeMode[] = ["light", "dark", "system"];

function RepoFlowIllustration() {
  return (
    <div className="illustration">
      <svg
        viewBox="0 0 380 116"
        role="img"
        aria-label="Repository flowing into an isolated container and a running app"
      >
        <rect
          x="12"
          y="26"
          width="84"
          height="64"
          rx="10"
          fill="var(--surface)"
          stroke="var(--border)"
          strokeWidth="1.5"
        />
        <circle cx="54" cy="48" r="10" fill="var(--primary-tint)" />
        <path
          d="M54 43v10M49 48h10"
          stroke="var(--primary)"
          strokeWidth="1.75"
          strokeLinecap="round"
        />
        <rect
          x="30"
          y="66"
          width="48"
          height="6"
          rx="3"
          fill="var(--on-surface-variant)"
          opacity=".3"
        />
        <rect
          x="38"
          y="76"
          width="32"
          height="5"
          rx="2.5"
          fill="var(--on-surface-variant)"
          opacity=".2"
        />
        <path
          d="M96 58h48"
          stroke="var(--primary)"
          strokeWidth="1.5"
          strokeDasharray="4 4"
          opacity=".6"
        />
        <circle cx="120" cy="58" r="3.5" fill="var(--primary)" />
        <rect
          x="144"
          y="18"
          width="92"
          height="80"
          rx="12"
          fill="var(--primary-tint)"
          fillOpacity=".5"
          stroke="var(--primary)"
          strokeOpacity=".5"
          strokeWidth="1.5"
        />
        <rect
          x="164"
          y="34"
          width="52"
          height="28"
          rx="6"
          fill="var(--surface)"
          stroke="var(--primary)"
          strokeWidth="1.5"
        />
        <rect
          x="172"
          y="42"
          width="14"
          height="12"
          rx="2"
          fill="var(--primary)"
          opacity=".3"
        />
        <rect
          x="190"
          y="42"
          width="18"
          height="5"
          rx="2"
          fill="var(--secondary)"
          opacity=".5"
        />
        <rect
          x="190"
          y="50"
          width="12"
          height="4"
          rx="2"
          fill="var(--on-surface-variant)"
          opacity=".3"
        />
        <rect
          x="164"
          y="72"
          width="52"
          height="8"
          rx="4"
          fill="var(--primary)"
          opacity=".25"
        />
        <path
          d="M236 58h48"
          stroke="var(--success)"
          strokeWidth="1.5"
          strokeDasharray="4 4"
          opacity=".6"
        />
        <circle cx="260" cy="58" r="3.5" fill="var(--success)" />
        <rect
          x="284"
          y="26"
          width="84"
          height="64"
          rx="10"
          fill="var(--surface)"
          stroke="var(--border)"
          strokeWidth="1.5"
        />
        <circle cx="298" cy="38" r="2.5" fill="var(--error)" />
        <circle cx="306" cy="38" r="2.5" fill="var(--warning)" />
        <circle cx="314" cy="38" r="2.5" fill="var(--success)" />
        <rect
          x="296"
          y="48"
          width="60"
          height="14"
          rx="4"
          fill="var(--success-tint)"
        />
        <rect
          x="304"
          y="53"
          width="32"
          height="4"
          rx="2"
          fill="var(--success)"
        />
        <rect
          x="296"
          y="68"
          width="44"
          height="6"
          rx="3"
          fill="var(--on-surface-variant)"
          opacity=".25"
        />
      </svg>
    </div>
  );
}

interface OnboardingPageProps {
  theme: ThemeMode;
  onThemeChange: (theme: ThemeMode) => void;
  onContinue: () => void;
}

export default function OnboardingPage({
  theme,
  onThemeChange,
  onContinue,
}: OnboardingPageProps) {
  const [notice, setNotice] = useState("");

  return (
    <div className="app-shell">
      <div className="ambient-glow ambient-glow-top" aria-hidden="true" />
      <div className="ambient-glow ambient-glow-bottom" aria-hidden="true" />

      <header className="titlebar">
        <div className="brand">
          <span className="brand-mark" aria-hidden="true">
            <Terminal size={15} strokeWidth={2.2} />
          </span>
          <span className="brand-name">RepoRun</span>
          <span className="version-badge">v1.4.2</span>
        </div>

        <div className="titlebar-actions">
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
        </div>
      </header>

      <main className="main-content">
        <section className="onboarding-card" aria-labelledby="welcome-title">
          <div className="welcome-column">
            <div className="welcome-heading">
              <div className="welcome-mark" aria-hidden="true">
                <Terminal size={23} strokeWidth={2.1} />
              </div>
              <div>
                <p className="eyebrow">Open-source developer runtime</p>
                <h1 id="welcome-title">Welcome to RepoRun</h1>
              </div>
            </div>

            <p className="welcome-copy">
              Any repository. One click. Ready to run. Paste any GitHub URL to
              automatically detect its framework, install dependencies,
              configure secrets, and boot inside an isolated Docker container.
            </p>

            <RepoFlowIllustration />
          </div>

          <section
            className="requirements-panel"
            aria-labelledby="requirements-title"
          >
            <div className="requirements-heading">
              <div>
                <h2 id="requirements-title">System Requirements</h2>
                <p>Example status · live checks aren&apos;t connected</p>
              </div>
              <span className="ready-badge">3 / 3 Ready</span>
            </div>

            <div
              className="progress-track"
              role="progressbar"
              aria-label="Example system requirements"
              aria-valuemin={0}
              aria-valuemax={3}
              aria-valuenow={3}
            >
              <span />
            </div>

            <div className="requirements-list">
              {systemRequirementSamples.map((requirement) => {
                const Icon =
                  requirement.icon === "git"
                    ? GitBranch
                    : requirement.icon === "docker"
                      ? Box
                      : Activity;

                return (
                  <div className="requirement-row" key={requirement.name}>
                    <div className="requirement-info">
                      <span className="requirement-icon" aria-hidden="true">
                        <Icon size={16} />
                      </span>
                      <div className="requirement-labels">
                        <p className="requirement-name">{requirement.name}</p>
                        <p className="requirement-detail">
                          {requirement.detail}
                        </p>
                      </div>
                    </div>
                    <span className="requirement-status">
                      <span aria-hidden="true" />
                      {requirement.status}
                    </span>
                  </div>
                );
              })}
            </div>

            <div className="onboarding-actions">
              <button
                className="button button-secondary"
                type="button"
                onClick={() =>
                  setNotice(
                    "Dependency installation is not connected in this preview.",
                  )
                }
              >
                <Download size={15} />
                <span>Install Missing Dependencies</span>
              </button>
              <button
                className="button button-primary"
                type="button"
                onClick={onContinue}
              >
                <span>Get Started</span>
                <ArrowRight size={16} />
              </button>
            </div>
            {notice && (
              <p className="action-notice" role="status">
                {notice}
              </p>
            )}
          </section>
        </section>
      </main>
    </div>
  );
}
