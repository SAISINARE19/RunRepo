// @vitest-environment jsdom

import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import MyProjectsPage from "./MyProjectsPage";
import ProjectWorkspacePage from "./ProjectWorkspacePage";

afterEach(cleanup);

describe("project workspace navigation", () => {
  it("opens a selected project from both My Projects views", () => {
    const onOpenProject = vi.fn();
    const onImportRepository = vi.fn();
    const onNotice = vi.fn();
    const props = { onImportRepository, onOpenProject, onNotice };

    const grid = render(<MyProjectsPage {...props} />);
    fireEvent.click(
      screen.getByRole("button", { name: "next-learn-dashboard" }),
    );
    expect(onOpenProject).toHaveBeenLastCalledWith("next-learn-dashboard");

    grid.unmount();
    render(<MyProjectsPage {...props} />);
    fireEvent.click(screen.getByRole("tab", { name: "Table" }));
    fireEvent.click(screen.getByRole("button", { name: "fastapi-rag-engine" }));
    expect(onOpenProject).toHaveBeenLastCalledWith("fastapi-rag-engine");
  });

  it("shows framework-specific workspace details and preview-only tab notices", () => {
    const onNotice = vi.fn();
    const onOpenLivePreview = vi.fn();

    render(
      <ProjectWorkspacePage
        onNotice={onNotice}
        onOpenLivePreview={onOpenLivePreview}
        projectName="fastapi-rag-engine"
      />,
    );

    expect(
      screen.getByRole("heading", { level: 1, name: "fastapi-rag-engine" }),
    ).toBeTruthy();
    expect(screen.getByText("python:3.12-slim")).toBeTruthy();
    expect(screen.getByText("FastAPI · Python 3.12")).toBeTruthy();
    expect(screen.getByText("8000 → 8000")).toBeTruthy();
    expect(
      screen
        .getByRole("tab", { name: "Overview" })
        .getAttribute("aria-selected"),
    ).toBe("true");

    fireEvent.click(screen.getByRole("tab", { name: "Live Preview" }));
    expect(onOpenLivePreview).toHaveBeenCalledOnce();
    fireEvent.click(screen.getByRole("tab", { name: "Terminal" }));
    expect(onNotice).toHaveBeenCalledWith(
      "Terminal isn't included in this project workspace preview.",
    );
  });
});
