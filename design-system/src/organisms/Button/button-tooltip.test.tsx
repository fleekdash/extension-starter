/**
 * @vitest-environment jsdom
 *
 * Icon-only Button auto-tooltip contract
 * (.cursor/rules/icon-button-tooltips.mdc):
 *  - icon-only + aria-label/title  → Radix tooltip on focus
 *  - title-only                    → aria-label is restored (accessible name)
 *  - explicit `tooltip`            → overrides derived content
 *  - tooltip={false}               → opts out
 *  - inside TooltipTrigger         → no duplicate tooltip
 *  - non-icon buttons              → no automatic tooltip
 */

import React from "react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { Button } from "./index";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "../../molecules/Tooltip";

class ResizeObserverMock {
  observe() {}
  unobserve() {}
  disconnect() {}
}
globalThis.ResizeObserver = ResizeObserverMock;

afterEach(cleanup);

const openTooltip = (el: HTMLElement) => fireEvent.focus(el);
const tooltipText = () =>
  screen
    .queryAllByRole("tooltip")
    .map((n) => n.textContent)
    .join("");

describe("Button icon-only auto-tooltip", () => {
  it("derives tooltip content from aria-label", () => {
    render(<Button size="icon" aria-label="Close drawer" icon="close" />);
    const btn = screen.getByRole("button", { name: "Close drawer" });
    openTooltip(btn);
    expect(tooltipText()).toBe("Close drawer");
  });

  it("derives tooltip content from title, drops the native hint and keeps the name", () => {
    render(<Button size="icon" title="Reload" icon="refreshCw" />);
    const btn = screen.getByRole("button", { name: "Reload" });
    openTooltip(btn);
    expect(tooltipText()).toBe("Reload");
    expect(btn.getAttribute("title")).toBeNull();
    expect(btn.getAttribute("aria-label")).toBe("Reload");
  });

  it("prefers the explicit tooltip prop over the label", () => {
    render(
      <Button
        size="icon"
        aria-label="Close"
        tooltip="Dismiss panel"
        icon="close"
      />,
    );
    openTooltip(screen.getByRole("button", { name: "Close" }));
    expect(tooltipText()).toBe("Dismiss panel");
  });

  it("tooltip={false} disables the automatic tooltip", () => {
    render(
      <Button size="icon" aria-label="Close" tooltip={false} icon="close" />,
    );
    const btn = screen.getByRole("button", { name: "Close" });
    openTooltip(btn);
    expect(tooltipText()).toBe("");
  });

  it("does not stack a second tooltip inside a TooltipTrigger", () => {
    render(
      <Tooltip>
        <TooltipTrigger asChild>
          <Button size="icon" aria-label="Parent tip" icon="pin" />
        </TooltipTrigger>
        <TooltipContent>Outer label</TooltipContent>
      </Tooltip>,
    );
    const btn = screen.getByRole("button", { name: "Parent tip" });
    openTooltip(btn);
    expect(tooltipText()).toBe("Outer label");
  });

  it("keeps the tooltip off buttons with visible text", () => {
    render(<Button aria-label="Save changes">Save changes</Button>);
    const btn = screen.getByRole("button", { name: "Save changes" });
    openTooltip(btn);
    expect(tooltipText()).toBe("");
  });

  it("renders no tooltip for an unlabeled icon button", () => {
    render(<Button size="icon" icon="close" />);
    const btn = document.querySelector("button");
    expect(btn).toBeTruthy();
    openTooltip(btn as HTMLElement);
    expect(tooltipText()).toBe("");
  });
});
