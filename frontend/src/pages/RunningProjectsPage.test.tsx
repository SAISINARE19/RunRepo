// @vitest-environment jsdom

import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import AppShell from "../components/layout/AppShell";
import RunningProjectsPage from "./RunningProjectsPage";

afterEach(cleanup);

describe("Running Projects", () => {
  it("renders sample resource metrics and active project details", () => {
    render(<RunningProjectsPage onNotice={vi.fn()} />);

    expect(
      screen.getByRole("heading", { name: "Running Projects" }),
    ).toBeTruthy();
    expect(
      screen.getByRole("region", {
        name: "Sample container resource metrics",
      }),
    ).toBeTruthy();
    expect(screen.getByText("24.8%")).toBeTruthy();
    expect(screen.getByText("6.4 / 16 GB")).toBeTruthy();
    expect(screen.getByText("next-learn-dashboard")).toBeTruthy();
    expect(screen.getByText("c7a9f2d8")).toBeTruthy();
    expect(screen.getByText("FastAPI")).toBeTruthy();
    expect(screen.getAllByText("Healthy")).toHaveLength(3);
    expect(
      screen.getByText(/metrics and container controls are not connected/i),
    ).toBeTruthy();
  });

  it("keeps all stop and restart controls preview-only", () => {
    const onNotice = vi.fn();
    render(<RunningProjectsPage onNotice={onNotice} />);

    fireEvent.click(screen.getByRole("button", { name: "Stop All" }));
    expect(onNotice).toHaveBeenLastCalledWith(
      "Stop All is preview-only; no container was changed.",
    );

    fireEvent.click(
      screen.getByRole("button", { name: "Restart next-learn-dashboard" }),
    );
    expect(onNotice).toHaveBeenLastCalledWith(
      "Restart next-learn-dashboard is preview-only; no container was changed.",
    );

    fireEvent.click(
      screen.getByRole("button", { name: "Stop fastapi-rag-engine" }),
    );
    expect(onNotice).toHaveBeenLastCalledWith(
      "Stop fastapi-rag-engine is preview-only; no container was changed.",
    );
  });

  it("routes the shared sidebar to Running Projects and marks it active", () => {
    const onNavigate = vi.fn();
    render(
      <AppShell
        activePage="running-projects"
        notice=""
        onNavigate={onNavigate}
        onNotice={vi.fn()}
        onThemeChange={vi.fn()}
        theme="dark"
      >
        {() => <RunningProjectsPage onNotice={vi.fn()} />}
      </AppShell>,
    );

    const navigationButton = screen.getByRole("button", {
      name: "Running Projects 4",
    });
    expect(navigationButton.getAttribute("aria-current")).toBe("page");
    fireEvent.click(navigationButton);
    expect(onNavigate).toHaveBeenCalledWith("running-projects");
  });
});
