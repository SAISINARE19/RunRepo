// @vitest-environment jsdom

import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import AppShell from "../components/layout/AppShell";
import AiAutoFixPage from "./AiAutoFixPage";

afterEach(cleanup);

describe("AI Auto Fix", () => {
  it("renders the sample error, root cause, and safe credential-placeholder diff", () => {
    render(<AiAutoFixPage onNotice={vi.fn()} />);

    expect(screen.getByRole("heading", { name: "AI Auto Fix" })).toBeTruthy();
    expect(screen.getByText("96% Confidence")).toBeTruthy();
    expect(screen.getByText("ECONNREFUSED 127.0.0.1:5432")).toBeTruthy();
    expect(
      screen.getByRole("heading", { name: "Root Cause Analysis" }),
    ).toBeTruthy();
    expect(screen.getByText(".env.local")).toBeTruthy();
    expect(
      screen.getByText(
        /postgresql:\/\/\$\{DB_USER\}:\$\{DB_PASSWORD\}@pg-local/,
      ),
    ).toBeTruthy();
    expect(screen.getByText("Proposed command · not executed")).toBeTruthy();
  });

  it("keeps analysis and fix actions preview-only", () => {
    const onNotice = vi.fn();
    render(<AiAutoFixPage onNotice={onNotice} />);

    fireEvent.click(screen.getByRole("button", { name: "Analyze Error" }));
    expect(onNotice).toHaveBeenLastCalledWith(
      "Analyze Error is preview-only; no files or commands were changed.",
    );

    fireEvent.click(
      screen.getByRole("button", { name: "Approve & Apply Fix" }),
    );
    expect(onNotice).toHaveBeenLastCalledWith(
      "Approve & Apply Fix is preview-only; no files or commands were changed.",
    );
  });

  it("routes the shared sidebar to AI Auto Fix and marks it active", () => {
    const onNavigate = vi.fn();
    render(
      <AppShell
        activePage="ai-fix"
        notice=""
        onNavigate={onNavigate}
        onNotice={vi.fn()}
        onThemeChange={vi.fn()}
        theme="dark"
      >
        {() => <AiAutoFixPage onNotice={vi.fn()} />}
      </AppShell>,
    );

    const navigationButton = screen.getByRole("button", {
      name: "AI Auto Fix",
    });
    expect(navigationButton.getAttribute("aria-current")).toBe("page");
    fireEvent.click(navigationButton);
    expect(onNavigate).toHaveBeenCalledWith("ai-fix");
  });
});
