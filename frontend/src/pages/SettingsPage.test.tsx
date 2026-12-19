// @vitest-environment jsdom

import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import AppShell from "../components/layout/AppShell";
import SettingsPage from "./SettingsPage";

afterEach(() => {
  cleanup();
  window.localStorage.removeItem("reporun-reduce-motion");
  document.documentElement.classList.remove("reduce-motion");
});

describe("Settings", () => {
  it("renders appearance, workspace limits, and app information", () => {
    render(
      <SettingsPage onNotice={vi.fn()} onThemeChange={vi.fn()} theme="dark" />,
    );

    expect(screen.getByRole("heading", { name: "Settings" })).toBeTruthy();
    expect(
      screen.getByRole("navigation", { name: "Settings categories" }),
    ).toBeTruthy();
    expect(
      screen.getByRole("heading", { name: "Workspace & Resource Limits" }),
    ).toBeTruthy();
    expect(screen.getByLabelText("Default Project Directory")).toHaveProperty(
      "value",
      "~/RepoRun/projects",
    );
    expect(screen.getByLabelText("Default Runtime")).toHaveProperty(
      "value",
      "Docker Desktop (Isolated)",
    );
    expect(screen.getByText("v1.4.2")).toBeTruthy();
  });

  it("updates the app theme and local preferences, then resets defaults", () => {
    const onThemeChange = vi.fn();
    const onNotice = vi.fn();
    render(
      <SettingsPage
        onNotice={onNotice}
        onThemeChange={onThemeChange}
        theme="dark"
      />,
    );

    fireEvent.click(screen.getByRole("button", { name: "Light" }));
    expect(onThemeChange).toHaveBeenLastCalledWith("light");

    fireEvent.change(screen.getByLabelText("Default Project Directory"), {
      target: { value: "D:/Projects" },
    });
    fireEvent.change(screen.getByLabelText("Max CPU per Container"), {
      target: { value: "8 vCPU" },
    });
    fireEvent.click(screen.getByLabelText("Auto-cleanup unused images"));
    fireEvent.click(screen.getByLabelText("Reduce Motion"));
    expect(screen.getByLabelText("Default Project Directory")).toHaveProperty(
      "value",
      "D:/Projects",
    );
    expect(document.documentElement.classList.contains("reduce-motion")).toBe(
      true,
    );

    fireEvent.click(screen.getByRole("button", { name: "Reset to Defaults" }));
    expect(screen.getByLabelText("Default Project Directory")).toHaveProperty(
      "value",
      "~/RepoRun/projects",
    );
    expect(screen.getByLabelText("Max CPU per Container")).toHaveProperty(
      "value",
      "4 vCPU",
    );
    expect(
      (screen.getByLabelText("Auto-cleanup unused images") as HTMLInputElement)
        .checked,
    ).toBe(true);
    expect(onThemeChange).toHaveBeenLastCalledWith("system");
    expect(onNotice).toHaveBeenLastCalledWith(
      "Settings reset in this preview; Docker and system configuration were not changed.",
    );
  });

  it("scrolls to represented categories and flags unavailable categories as previews", () => {
    const onNotice = vi.fn();
    render(
      <SettingsPage
        onNotice={onNotice}
        onThemeChange={vi.fn()}
        theme="system"
      />,
    );

    fireEvent.click(screen.getByRole("button", { name: "Resource Limits" }));
    expect(
      screen
        .getByRole("button", { name: "Resource Limits" })
        .getAttribute("aria-current"),
    ).toBe("location");

    fireEvent.click(screen.getByRole("button", { name: "AI Providers" }));
    expect(onNotice).toHaveBeenCalledWith(
      "AI Providers settings are not included in this screen preview.",
    );
    expect(
      screen
        .getByRole("button", { name: "Resource Limits" })
        .getAttribute("aria-current"),
    ).toBe("location");

    fireEvent.click(screen.getByRole("button", { name: "Check for Updates" }));
    expect(onNotice).toHaveBeenLastCalledWith(
      "Check for Updates is preview-only; no update service was contacted.",
    );
  });

  it("routes the shared sidebar to Settings and marks it active", () => {
    const onNavigate = vi.fn();
    render(
      <AppShell
        activePage="settings"
        notice=""
        onNavigate={onNavigate}
        onNotice={vi.fn()}
        onThemeChange={vi.fn()}
        theme="light"
      >
        {() => (
          <SettingsPage
            onNotice={vi.fn()}
            onThemeChange={vi.fn()}
            theme="light"
          />
        )}
      </AppShell>,
    );

    const navigationButton = screen.getByRole("button", { name: "Settings" });
    expect(navigationButton.getAttribute("aria-current")).toBe("page");
    fireEvent.click(navigationButton);
    expect(onNavigate).toHaveBeenCalledWith("settings");
  });
});
