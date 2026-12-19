// @vitest-environment jsdom

import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import AppShell from "../components/layout/AppShell";
import ContainersStoragePage from "./ContainersStoragePage";

afterEach(cleanup);

describe("Containers & Storage", () => {
  it("renders disk allocation, sample containers, details, and cleanup recommendations", () => {
    render(<ContainersStoragePage onNotice={vi.fn()} />);

    expect(
      screen.getByRole("heading", { name: "Containers & Storage" }),
    ).toBeTruthy();
    expect(
      screen.getByRole("region", { name: "Sample Docker disk allocation" }),
    ).toBeTruthy();
    expect(screen.getByText("18.7 GB")).toBeTruthy();
    expect(
      screen.getByRole("button", { name: "Select reporun-acme-web" }),
    ).toBeTruthy();
    expect(screen.getByText("reporun-fastapi-ml")).toBeTruthy();
    expect(screen.getByText("Container Details")).toBeTruthy();
    expect(screen.getByText("reporun_isolated")).toBeTruthy();
    expect(screen.getByText("Cleanup Recommendations")).toBeTruthy();
    expect(screen.getByText(/no Docker resources are connected/i)).toBeTruthy();
  });

  it("switches between sample resource tabs and updates selected details", () => {
    render(<ContainersStoragePage onNotice={vi.fn()} />);

    fireEvent.click(screen.getByRole("tab", { name: "Stopped (2)" }));
    expect(
      screen
        .getByRole("tab", { name: "Stopped (2)" })
        .getAttribute("aria-selected"),
    ).toBe("true");
    expect(screen.getByText("reporun-worker-old")).toBeTruthy();
    fireEvent.click(
      screen.getByRole("button", { name: "Select reporun-worker-old" }),
    );
    expect(screen.getByText("Exited 14 days ago")).toBeTruthy();

    fireEvent.click(screen.getByRole("tab", { name: "Docker Images (7)" }));
    expect(screen.getByRole("columnheader", { name: "Image" })).toBeTruthy();
    expect(screen.getAllByText("node:20-alpine").length).toBeGreaterThan(0);
    expect(screen.getByText("Image Details")).toBeTruthy();

    fireEvent.click(screen.getByRole("tab", { name: "Build Cache" }));
    expect(
      screen.getByRole("columnheader", { name: "Build Layer" }),
    ).toBeTruthy();
    expect(screen.getAllByText("npm dependency layer").length).toBeGreaterThan(
      0,
    );
    expect(screen.getByText("Build Cache Details")).toBeTruthy();
  });

  it("confirms cleanup only as a preview and keeps resource actions disconnected", () => {
    const onNotice = vi.fn();
    render(<ContainersStoragePage onNotice={onNotice} />);

    fireEvent.click(
      screen.getByRole("button", { name: "Prune Unused (4.8 GB)" }),
    );
    expect(
      screen.getByRole("dialog", { name: "Prune Unused Resources?" }),
    ).toBeTruthy();
    expect(
      screen.getByText(/no Docker resources will be removed/i),
    ).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Confirm Preview" }));
    expect(onNotice).toHaveBeenLastCalledWith(
      "Prune Unused is preview-only; no container or storage was changed.",
    );
    expect(screen.queryByRole("dialog")).toBeNull();

    fireEvent.click(
      screen.getByRole("button", { name: "Stop reporun-acme-web" }),
    );
    expect(onNotice).toHaveBeenLastCalledWith(
      "Stop reporun-acme-web is preview-only; no container or storage was changed.",
    );
  });

  it("routes the shared sidebar to Containers & Storage and marks it active", () => {
    const onNavigate = vi.fn();
    render(
      <AppShell
        activePage="containers-storage"
        notice=""
        onNavigate={onNavigate}
        onNotice={vi.fn()}
        onThemeChange={vi.fn()}
        theme="dark"
      >
        {() => <ContainersStoragePage onNotice={vi.fn()} />}
      </AppShell>,
    );

    const navigationButton = screen.getByRole("button", { name: "Containers" });
    expect(navigationButton.getAttribute("aria-current")).toBe("page");
    fireEvent.click(navigationButton);
    expect(onNavigate).toHaveBeenCalledWith("containers-storage");
  });
});
