// @vitest-environment jsdom

import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import AppShell from "../components/layout/AppShell";
import CliIntegrationsPage from "./CliIntegrationsPage";

afterEach(cleanup);

describe("CLI & Integrations", () => {
  it("renders sample install commands, reference commands, and integration status", () => {
    render(<CliIntegrationsPage onNotice={vi.fn()} />);

    expect(
      screen.getByRole("heading", { name: "CLI & Integrations" }),
    ).toBeTruthy();
    expect(screen.getByText("brew install reporun/tap/reporun")).toBeTruthy();
    expect(screen.getByText("npm install -g @reporun/cli")).toBeTruthy();
    expect(screen.getByText("reporun run owner/repository")).toBeTruthy();
    expect(screen.getByText("VS Code Integration")).toBeTruthy();
    expect(screen.getByText("@alexdev")).toBeTruthy();
    expect(
      screen.getByText(/does not connect to local tools or external services/i),
    ).toBeTruthy();
  });

  it("keeps CLI and integration actions preview-only", () => {
    const onNotice = vi.fn();
    render(<CliIntegrationsPage onNotice={onNotice} />);

    fireEvent.click(screen.getByRole("button", { name: "Verify CLI in PATH" }));
    expect(onNotice).toHaveBeenLastCalledWith(
      "Verify CLI in PATH is preview-only; no local CLI check was performed.",
    );

    fireEvent.click(screen.getByRole("button", { name: "Configure" }));
    expect(onNotice).toHaveBeenLastCalledWith(
      "Configure VS Code Integration is preview-only; no integration settings were changed.",
    );
  });

  it("surfaces clipboard access failure when copying is unavailable", () => {
    const onNotice = vi.fn();
    render(<CliIntegrationsPage onNotice={onNotice} />);

    fireEvent.click(screen.getByRole("button", { name: "Copy npm command" }));
    expect(onNotice).toHaveBeenCalledWith(
      "Could not copy npm command. Clipboard access was denied.",
    );
  });

  it("copies the selected sample command when clipboard access is available", async () => {
    const clipboardDescriptor = Object.getOwnPropertyDescriptor(
      navigator,
      "clipboard",
    );
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, "clipboard", {
      configurable: true,
      value: { writeText },
    });

    try {
      const onNotice = vi.fn();
      render(<CliIntegrationsPage onNotice={onNotice} />);

      fireEvent.click(screen.getByRole("button", { name: "Copy npm command" }));

      await waitFor(() => {
        expect(writeText).toHaveBeenCalledWith("npm install -g @reporun/cli");
        expect(onNotice).toHaveBeenCalledWith(
          "npm command copied to the clipboard.",
        );
      });
    } finally {
      if (clipboardDescriptor) {
        Object.defineProperty(navigator, "clipboard", clipboardDescriptor);
      } else {
        Reflect.deleteProperty(navigator, "clipboard");
      }
    }
  });

  it("routes the shared sidebar to CLI & Integrations and marks it active", () => {
    const onNavigate = vi.fn();
    render(
      <AppShell
        activePage="cli-integrations"
        notice=""
        onNavigate={onNavigate}
        onNotice={vi.fn()}
        onThemeChange={vi.fn()}
        theme="dark"
      >
        {() => <CliIntegrationsPage onNotice={vi.fn()} />}
      </AppShell>,
    );

    const navigationButton = screen.getByRole("button", { name: "CLI" });
    expect(navigationButton.getAttribute("aria-current")).toBe("page");
    fireEvent.click(navigationButton);
    expect(onNavigate).toHaveBeenCalledWith("cli-integrations");
  });
});
