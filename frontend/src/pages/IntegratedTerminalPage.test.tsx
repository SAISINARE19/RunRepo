// @vitest-environment jsdom

import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import AppShell from "../components/layout/AppShell";
import IntegratedTerminalPage from "./IntegratedTerminalPage";

afterEach(cleanup);

describe("Integrated Terminal", () => {
  it("filters sample output by stream and search text", () => {
    render(
      <IntegratedTerminalPage
        onNotice={vi.fn()}
        projectName="next-learn-dashboard"
      />,
    );

    expect(screen.getByText(/Next\.js 15\.1\.0/)).toBeTruthy();
    expect(screen.getByText(/ECONNREFUSED/)).toBeTruthy();

    fireEvent.click(screen.getByRole("tab", { name: "build-output" }));
    fireEvent.click(screen.getByRole("button", { name: "Build" }));
    expect(screen.getByText(/Cloning https:\/\/github\.com/)).toBeTruthy();
    expect(screen.queryByText(/ECONNREFUSED/)).toBeNull();

    fireEvent.change(screen.getByRole("searchbox", { name: "Search logs" }), {
      target: { value: "security" },
    });
    expect(screen.getByText(/postinstall script \(sandboxed\)/)).toBeTruthy();
    expect(screen.queryByText(/Cloning https:\/\/github\.com/)).toBeNull();
  });

  it("clears only the active tab and creates an empty new terminal tab", () => {
    const onNotice = vi.fn();

    render(
      <IntegratedTerminalPage
        onNotice={onNotice}
        projectName="next-learn-dashboard"
      />,
    );

    fireEvent.click(screen.getByRole("button", { name: "Clear" }));
    expect(
      screen.getByText("This terminal tab has no sample output."),
    ).toBeTruthy();
    expect(onNotice).toHaveBeenLastCalledWith(
      "Visible sample terminal output was cleared.",
    );

    fireEvent.click(screen.getByRole("button", { name: "New terminal tab" }));
    expect(
      screen
        .getByRole("tab", { name: "shell 1" })
        .getAttribute("aria-selected"),
    ).toBe("true");
    expect(
      screen.getByText("This terminal tab has no sample output."),
    ).toBeTruthy();
  });

  it("switches project context to its existing terminal session", () => {
    render(
      <IntegratedTerminalPage
        onNotice={vi.fn()}
        projectName="next-learn-dashboard"
      />,
    );

    fireEvent.change(screen.getByRole("combobox", { name: "Select project" }), {
      target: { value: "fastapi-rag-engine" },
    });

    expect(
      screen
        .getByRole("tab", { name: "fastapi-rag" })
        .getAttribute("aria-selected"),
    ).toBe("true");
    expect(screen.getByText(/Uvicorn running on/)).toBeTruthy();
  });

  it("routes the shared sidebar to Terminal and marks it active", () => {
    const onNavigate = vi.fn();

    render(
      <AppShell
        activePage="terminal"
        notice=""
        onNavigate={onNavigate}
        onNotice={vi.fn()}
        onThemeChange={vi.fn()}
        theme="dark"
      >
        {() => (
          <IntegratedTerminalPage
            onNotice={vi.fn()}
            projectName="next-learn-dashboard"
          />
        )}
      </AppShell>,
    );

    const terminalNavigation = screen.getByRole("button", { name: "Terminal" });
    expect(terminalNavigation.getAttribute("aria-current")).toBe("page");
    fireEvent.click(terminalNavigation);
    expect(onNavigate).toHaveBeenCalledWith("terminal");
  });
});
