// @vitest-environment jsdom

import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import AppShell from "../components/layout/AppShell";
import EnvironmentVariablesPage from "./EnvironmentVariablesPage";

afterEach(cleanup);

describe("Environment Variables", () => {
  it("renders project-scoped variables and keeps sensitive sample values masked", () => {
    render(<EnvironmentVariablesPage onNotice={vi.fn()} />);

    expect(
      screen.getByRole("heading", { name: "Environment Variables" }),
    ).toBeTruthy();
    expect(screen.getByText("DATABASE_URL")).toBeTruthy();
    expect(screen.getByText("AUTH_SECRET")).toBeTruthy();
    expect(screen.getByText("OPENAI_API_KEY")).toBeTruthy();
    expect(screen.getAllByText("Required · Set")).toHaveLength(2);
    expect(screen.getByText("Required · Missing")).toBeTruthy();
    expect(screen.getByText("http://localhost:3000")).toBeTruthy();
    expect(
      screen.getByText(/does not persist or encrypt secrets/i),
    ).toBeTruthy();
    expect(
      screen.queryByText(
        "postgresql://preview:sample-only@localhost:5432/demo",
      ),
    ).toBeNull();

    fireEvent.click(screen.getByRole("button", { name: "Show DATABASE_URL" }));
    expect(
      screen.getByText("postgresql://preview:sample-only@localhost:5432/demo"),
    ).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Hide DATABASE_URL" }));
    expect(
      screen.queryByText(
        "postgresql://preview:sample-only@localhost:5432/demo",
      ),
    ).toBeNull();
  });

  it("sets a missing required value in local preview state only", () => {
    const onNotice = vi.fn();
    render(<EnvironmentVariablesPage onNotice={onNotice} />);

    fireEvent.click(
      screen.getByRole("button", { name: "Set value for OPENAI_API_KEY" }),
    );
    fireEvent.change(screen.getByLabelText("Value"), {
      target: { value: "preview-key-not-real" },
    });
    fireEvent.click(screen.getByRole("button", { name: "Save in preview" }));

    expect(screen.getAllByText("Required · Set")).toHaveLength(3);
    expect(screen.queryByText("preview-key-not-real")).toBeNull();
    expect(onNotice).toHaveBeenLastCalledWith(
      "Variable updated in this preview only; nothing was written to disk.",
    );
  });

  it("imports pasted key/value lines into preview state without exposing secret values", () => {
    const onNotice = vi.fn();
    render(<EnvironmentVariablesPage onNotice={onNotice} />);

    fireEvent.click(screen.getByRole("button", { name: "Import .env" }));
    fireEvent.change(screen.getByLabelText("Paste .env content"), {
      target: {
        value:
          'AUTH_URL="http://localhost:4000"\nNEW_API_TOKEN="sample-token-only"\n# ignored',
      },
    });
    fireEvent.click(screen.getByRole("button", { name: "Import variables" }));

    expect(screen.getByText("http://localhost:4000")).toBeTruthy();
    expect(screen.getByText("NEW_API_TOKEN")).toBeTruthy();
    expect(screen.queryByText("sample-token-only")).toBeNull();
    expect(onNotice).toHaveBeenLastCalledWith(
      "2 variables imported into this preview only; no file was read or written.",
    );
  });

  it("routes the shared sidebar to Environment Variables and marks it active", () => {
    const onNavigate = vi.fn();
    render(
      <AppShell
        activePage="environment-variables"
        notice=""
        onNavigate={onNavigate}
        onNotice={vi.fn()}
        onThemeChange={vi.fn()}
        theme="dark"
      >
        {() => <EnvironmentVariablesPage onNotice={vi.fn()} />}
      </AppShell>,
    );

    const navigationButton = screen.getByRole("button", {
      name: "Environment Variables",
    });
    expect(navigationButton.getAttribute("aria-current")).toBe("page");
    fireEvent.click(navigationButton);
    expect(onNavigate).toHaveBeenCalledWith("environment-variables");
  });
});
