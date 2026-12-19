// @vitest-environment jsdom

import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import AppShell from "../components/layout/AppShell";
import SecurityScannerPage from "./SecurityScannerPage";

afterEach(cleanup);

describe("Security Scanner", () => {
  it("renders illustrative severity counts, findings, and scan history", () => {
    render(<SecurityScannerPage onNotice={vi.fn()} />);

    expect(
      screen.getByRole("heading", { name: "Security Scanner" }),
    ).toBeTruthy();
    expect(
      screen.getByRole("region", { name: "Sample security finding counts" }),
    ).toBeTruthy();
    expect(
      screen.getByText("Container runs as root user in Dockerfile"),
    ).toBeTruthy();
    expect(
      screen.getByText("Install lifecycle script in prisma@5.20.0"),
    ).toBeTruthy();
    expect(screen.getByText("Exposed Port 3000 (HTTP)")).toBeTruthy();
    expect(screen.getByText("Scan History")).toBeTruthy();
    expect(screen.getByText(/no repository scan has been run/i)).toBeTruthy();
    expect(
      screen.getByText(/do not guarantee repository safety/i),
    ).toBeTruthy();
  });

  it("keeps rescan, execution-plan review, and enforcement disconnected", () => {
    const onNotice = vi.fn();
    render(<SecurityScannerPage onNotice={onNotice} />);

    fireEvent.click(screen.getByRole("button", { name: "Rescan" }));
    expect(onNotice).toHaveBeenLastCalledWith(
      "Rescan is preview-only; no scan or project configuration changed.",
    );

    fireEvent.click(
      screen.getByRole("button", { name: "Review Execution Plan" }),
    );
    expect(onNotice).toHaveBeenLastCalledWith(
      "Review Execution Plan is preview-only; no scan or project configuration changed.",
    );

    const enforceButton = screen.getByRole("button", {
      name: "Enforce non-root isolation",
    });
    fireEvent.click(enforceButton);
    expect(enforceButton.getAttribute("aria-pressed")).toBe("true");
    expect(onNotice).toHaveBeenLastCalledWith(
      "Enforce is preview-only; no scan or project configuration changed.",
    );
  });

  it("routes the shared sidebar to Security Scanner and marks it active", () => {
    const onNavigate = vi.fn();
    render(
      <AppShell
        activePage="security-scanner"
        notice=""
        onNavigate={onNavigate}
        onNotice={vi.fn()}
        onThemeChange={vi.fn()}
        theme="dark"
      >
        {() => <SecurityScannerPage onNotice={vi.fn()} />}
      </AppShell>,
    );

    const navigationButton = screen.getByRole("button", {
      name: "Security Scanner",
    });
    expect(navigationButton.getAttribute("aria-current")).toBe("page");
    fireEvent.click(navigationButton);
    expect(onNavigate).toHaveBeenCalledWith("security-scanner");
  });
});
