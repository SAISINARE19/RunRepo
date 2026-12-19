// @vitest-environment jsdom

import {
  cleanup,
  fireEvent,
  render,
  screen,
  within,
} from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import AppShell from "./AppShell";

afterEach(cleanup);

describe("Command Palette", () => {
  function renderShell() {
    const onNavigate = vi.fn();
    const onNotice = vi.fn();
    const onThemeChange = vi.fn();

    render(
      <AppShell
        activePage="overview"
        notice=""
        onNavigate={onNavigate}
        onNotice={onNotice}
        onThemeChange={onThemeChange}
        theme="dark"
      >
        {() => <div>Overview preview</div>}
      </AppShell>,
    );

    return { onNavigate, onNotice, onThemeChange };
  }

  it("opens from the search control and renders the supplied palette groups", () => {
    renderShell();

    fireEvent.click(
      screen.getByRole("button", {
        name: "Search projects, containers, or commands",
      }),
    );

    const palette = screen.getByRole("dialog", { name: "Command Palette" });
    expect(palette).toBeTruthy();
    expect(within(palette).getByText("Quick Actions")).toBeTruthy();
    expect(within(palette).getByText("Running Projects")).toBeTruthy();
    expect(within(palette).getByText("Navigation")).toBeTruthy();
    expect(
      within(palette).getByText("Import Repository from GitHub"),
    ).toBeTruthy();
    expect(within(palette).getByText("acme/nextjs-dashboard")).toBeTruthy();
    expect(within(palette).getByText("Containers & Storage")).toBeTruthy();
    expect(within(palette).getByText("RepoRun Command Palette")).toBeTruthy();
  });

  it("filters results and executes navigation and theme actions", () => {
    const { onNavigate, onThemeChange, onNotice } = renderShell();

    fireEvent.keyDown(window, { key: "k", ctrlKey: true });
    const search = screen.getByRole("textbox", {
      name: "Search projects, commands, containers, or paste a GitHub URL",
    });
    fireEvent.change(search, { target: { value: "containers" } });
    expect(screen.getByText("Containers & Storage")).toBeTruthy();
    expect(screen.queryByText("Quick Actions")).toBeNull();

    fireEvent.keyDown(search, { key: "Enter" });
    expect(onNavigate).toHaveBeenCalledWith("containers-storage");

    fireEvent.click(
      screen.getByRole("button", {
        name: "Search projects, containers, or commands",
      }),
    );
    fireEvent.change(
      screen.getByRole("textbox", {
        name: "Search projects, commands, containers, or paste a GitHub URL",
      }),
      { target: { value: "theme" } },
    );
    fireEvent.click(screen.getByText("Switch Theme (Light / Dark / System)"));
    expect(onThemeChange).toHaveBeenCalledWith("system");
    expect(onNotice).toHaveBeenCalledWith("Theme switched to system.");
  });

  it("supports arrow-key selection and closes with Escape", () => {
    renderShell();
    fireEvent.click(
      screen.getByRole("button", {
        name: "Search projects, containers, or commands",
      }),
    );

    const search = screen.getByRole("textbox", {
      name: "Search projects, commands, containers, or paste a GitHub URL",
    });
    fireEvent.keyDown(search, { key: "ArrowDown" });
    fireEvent.keyDown(search, { key: "Enter" });
    expect(
      screen.queryByRole("dialog", { name: "Command Palette" }),
    ).toBeNull();

    fireEvent.click(
      screen.getByRole("button", {
        name: "Search projects, containers, or commands",
      }),
    );
    fireEvent.keyDown(window, { key: "Escape" });
    expect(
      screen.queryByRole("dialog", { name: "Command Palette" }),
    ).toBeNull();
  });
});
