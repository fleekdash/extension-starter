/**
 * @vitest-environment jsdom
 *
 * TabsTrigger `asChild` contract: Radix Slot requires exactly one React
 * element child. The sliding-pill span is a sibling of `children`, so
 * rendering `{showPill && ...}{children}` unconditionally produced a
 * two-slot children array (`[false, <div/>]`) and crashed every slotted
 * trigger with `React.Children.only` — the pill can never exist inside a
 * slotted trigger, so `asChild` must forward `children` alone.
 */

import React from "react";
import { afterEach, describe, expect, it } from "vitest";
import { cleanup, render } from "@testing-library/react";
import { Tabs, TabsList, TabsTrigger } from "./index";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "../Tooltip";

class ResizeObserverMock {
  observe() {}
  unobserve() {}
  disconnect() {}
}
globalThis.ResizeObserver = ResizeObserverMock;

afterEach(cleanup);

describe("TabsTrigger asChild", () => {
  it("renders the slotted element without Children.only errors (inactive)", () => {
    const { getByRole } = render(
      <Tabs defaultValue="month">
        <TabsList>
          <TabsTrigger value="year" asChild>
            <div data-testid="slotted-year">Year</div>
          </TabsTrigger>
        </TabsList>
      </Tabs>,
    );
    const tab = getByRole("tab");
    expect(tab.getAttribute("data-testid")).toBe("slotted-year");
    expect(tab.getAttribute("data-state")).toBe("inactive");
  });

  it("renders the slotted element when the trigger is active", () => {
    const { getByRole } = render(
      <Tabs defaultValue="year">
        <TabsList>
          <TabsTrigger value="year" asChild>
            <div data-testid="slotted-year">Year</div>
          </TabsTrigger>
        </TabsList>
      </Tabs>,
    );
    const tab = getByRole("tab");
    expect(tab.getAttribute("data-state")).toBe("active");
  });

  it("works inside a TooltipTrigger asChild composition (calendar view tabs)", () => {
    const { getByRole } = render(
      <TooltipProvider delayDuration={0}>
        <Tabs defaultValue="month">
          <TabsList>
            <Tooltip>
              <TooltipTrigger asChild>
                <div data-testid="tooltip-anchor">
                  <TabsTrigger value="year" asChild>
                    <div data-testid="slotted-year">Year</div>
                  </TabsTrigger>
                </div>
              </TooltipTrigger>
              <TooltipContent>Year view</TooltipContent>
            </Tooltip>
          </TabsList>
        </Tabs>
      </TooltipProvider>,
    );
    expect(getByRole("tab").getAttribute("data-testid")).toBe("slotted-year");
  });

  it("keeps the sliding pill for non-slotted active triggers", () => {
    const { getByRole } = render(
      <Tabs defaultValue="month">
        <TabsList>
          <TabsTrigger value="month">Month</TabsTrigger>
          <TabsTrigger value="year">Year</TabsTrigger>
        </TabsList>
      </Tabs>,
    );
    const activeTab = getByRole("tab", { name: "Month" });
    expect(activeTab.getAttribute("data-state")).toBe("active");
    // pill is a sibling span with the shared layoutId
    const pill = activeTab.querySelector("span.bg-primary");
    expect(pill).not.toBeNull();
  });
});
