// @vitest-environment jsdom

import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import AppShell from "../components/layout/AppShell";
import BuildProgressPage from "./BuildProgressPage";
import LivePreviewPage from "./LivePreviewPage";

afterEach(cleanup);

describe("Live Preview", () => {
  it("renders sample project content and switches viewport and console state", () => {
    const onNotice = vi.fn();

    render(
      <LivePreviewPage onNotice={onNotice} projectName="fastapi-rag-engine" />,
    );

    expect(
      screen.getByRole("heading", {
        level: 1,
        name: "Acme Financial Dashboard",
      }),
    ).toBeTruthy();
    expect(
      screen
        .getByRole("textbox", { name: "Preview URL" })
        .getAttribute("value"),
    ).toBe("http://localhost:8000/dashboard");
    expect(screen.getByText("Sample Preview")).toBeTruthy();

    const previewUrl = screen.getByRole("textbox", { name: "Preview URL" });
    fireEvent.change(previewUrl, {
      target: { value: "http://localhost:8000/reports" },
    });
    fireEvent.keyDown(previewUrl, { key: "Enter" });
    expect(onNotice).toHaveBeenLastCalledWith(
      "Preview navigation is preview-only; no container or browser was accessed.",
    );

    fireEvent.click(screen.getByRole("button", { name: "Tablet viewport" }));
    expect(
      screen
        .getByRole("button", { name: "Tablet viewport" })
        .getAttribute("aria-pressed"),
    ).toBe("true");
    expect(screen.getByText("768 × 1024")).toBeTruthy();

    fireEvent.click(screen.getByRole("button", { name: "Console" }));
    expect(
      screen
        .getByRole("button", { name: "Console" })
        .getAttribute("aria-expanded"),
    ).toBe("false");
    expect(
      screen.queryByRole("region", { name: "Runtime Console sample logs" }),
    ).toBeNull();
  });

  it("keeps refresh and external browser actions preview-only", () => {
    const onNotice = vi.fn();

    render(
      <LivePreviewPage
        onNotice={onNotice}
        projectName="next-learn-dashboard"
      />,
    );

    fireEvent.click(screen.getByRole("button", { name: "Refresh" }));
    expect(onNotice).toHaveBeenLastCalledWith(
      "Refresh is preview-only; no container or browser was accessed.",
    );

    fireEvent.click(
      screen.getByRole("button", { name: "Open in external browser" }),
    );
    expect(onNotice).toHaveBeenLastCalledWith(
      "Open in external browser is preview-only; no container or browser was accessed.",
    );
  });

  it("routes the shared sidebar to Live Preview and marks it active", () => {
    const onNavigate = vi.fn();

    render(
      <AppShell
        activePage="live-preview"
        notice=""
        onNavigate={onNavigate}
        onNotice={vi.fn()}
        onThemeChange={vi.fn()}
        theme="dark"
      >
        {() => (
          <LivePreviewPage
            onNotice={vi.fn()}
            projectName="next-learn-dashboard"
          />
        )}
      </AppShell>,
    );

    const livePreviewNavigation = screen.getByRole("button", {
      name: "Live Preview",
    });
    expect(livePreviewNavigation.getAttribute("aria-current")).toBe("page");
    fireEvent.click(livePreviewNavigation);
    expect(onNavigate).toHaveBeenCalledWith("live-preview");
  });

  it("opens Live Preview from Build & Execution Progress", () => {
    const onOpenLivePreview = vi.fn();

    render(
      <BuildProgressPage
        onNotice={vi.fn()}
        onOpenLivePreview={onOpenLivePreview}
      />,
    );

    fireEvent.click(screen.getByRole("button", { name: "Live Preview" }));
    expect(onOpenLivePreview).toHaveBeenCalledOnce();
  });
});
