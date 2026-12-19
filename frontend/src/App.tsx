import { useState } from "react";
import AppShell from "./components/layout/AppShell";
import BuildProgressPage from "./pages/BuildProgressPage";
import AiAutoFixPage from "./pages/AiAutoFixPage";
import ImportRepositoryPage from "./pages/ImportRepositoryPage";
import LivePreviewPage from "./pages/LivePreviewPage";
import MyProjectsPage from "./pages/MyProjectsPage";
import OnboardingPage from "./pages/OnboardingPage";
import OverviewPage from "./pages/OverviewPage";
import ProjectWorkspacePage from "./pages/ProjectWorkspacePage";
import IntegratedTerminalPage from "./pages/IntegratedTerminalPage";
import EnvironmentVariablesPage from "./pages/EnvironmentVariablesPage";
import RunningProjectsPage from "./pages/RunningProjectsPage";
import SecurityScannerPage from "./pages/SecurityScannerPage";
import ContainersStoragePage from "./pages/ContainersStoragePage";
import CliIntegrationsPage from "./pages/CliIntegrationsPage";
import SettingsPage from "./pages/SettingsPage";
import { useTheme } from "./hooks/useTheme";

type AppScreen =
  | "onboarding"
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

function getInitialScreen(): AppScreen {
  return window.localStorage.getItem("reporun-onboarding-complete") === "true"
    ? "overview"
    : "onboarding";
}

export default function App() {
  const { theme, setTheme } = useTheme();
  const [screen, setScreen] = useState<AppScreen>(getInitialScreen);
  const [selectedProjectName, setSelectedProjectName] = useState(
    "next-learn-dashboard",
  );
  const [notice, setNotice] = useState("");

  function continueToOverview() {
    window.localStorage.setItem("reporun-onboarding-complete", "true");
    setScreen("overview");
  }

  if (screen === "onboarding") {
    return (
      <OnboardingPage
        theme={theme}
        onThemeChange={setTheme}
        onContinue={continueToOverview}
      />
    );
  }

  return (
    <AppShell
      theme={theme}
      onThemeChange={setTheme}
      notice={notice}
      onNotice={setNotice}
      activePage={screen}
      onNavigate={setScreen}
    >
      {(openPalette) =>
        screen === "overview" ? (
          <OverviewPage
            onNotice={setNotice}
            onOpenPalette={openPalette}
            onNewProject={() => setScreen("new-project")}
            onMyProjects={() => setScreen("my-projects")}
          />
        ) : screen === "new-project" ? (
          <ImportRepositoryPage
            onNotice={setNotice}
            onReviewRun={() => setScreen("build-progress")}
          />
        ) : screen === "my-projects" ? (
          <MyProjectsPage
            onImportRepository={() => setScreen("new-project")}
            onOpenProject={(projectName) => {
              setSelectedProjectName(projectName);
              setScreen("project-workspace");
            }}
            onNotice={setNotice}
          />
        ) : screen === "project-workspace" ? (
          <ProjectWorkspacePage
            onNotice={setNotice}
            onOpenLivePreview={() => setScreen("live-preview")}
            projectName={selectedProjectName}
          />
        ) : screen === "live-preview" ? (
          <LivePreviewPage
            onNotice={setNotice}
            projectName={selectedProjectName}
          />
        ) : screen === "terminal" ? (
          <IntegratedTerminalPage
            onNotice={setNotice}
            projectName={selectedProjectName}
          />
        ) : screen === "ai-fix" ? (
          <AiAutoFixPage onNotice={setNotice} />
        ) : screen === "environment-variables" ? (
          <EnvironmentVariablesPage onNotice={setNotice} />
        ) : screen === "running-projects" ? (
          <RunningProjectsPage onNotice={setNotice} />
        ) : screen === "security-scanner" ? (
          <SecurityScannerPage onNotice={setNotice} />
        ) : screen === "containers-storage" ? (
          <ContainersStoragePage onNotice={setNotice} />
        ) : screen === "cli-integrations" ? (
          <CliIntegrationsPage onNotice={setNotice} />
        ) : screen === "settings" ? (
          <SettingsPage
            onNotice={setNotice}
            onThemeChange={setTheme}
            theme={theme}
          />
        ) : (
          <BuildProgressPage
            onNotice={setNotice}
            onOpenLivePreview={() => setScreen("live-preview")}
          />
        )
      }
    </AppShell>
  );
}
