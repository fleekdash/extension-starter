/**
 * @vitest-environment jsdom
 */
import React from "react";
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { Button } from "./index";

class ResizeObserverMock {
  observe() {}
  unobserve() {}
  disconnect() {}
}
globalThis.ResizeObserver = ResizeObserverMock;

afterEach(cleanup);

const TestLink = React.forwardRef<
  HTMLAnchorElement,
  React.ComponentPropsWithoutRef<"a">
>((props, ref) => <a ref={ref} {...props} />);
TestLink.displayName = "TestLink";

describe("Button asChild", () => {
  it("merges button styling and icon props onto a composite link child", () => {
    render(
      <Button asChild variant="warning" size="xs" icon="lock">
        <TestLink href="/settings/ai">AI Not Active</TestLink>
      </Button>,
    );

    const link = screen.getByRole("link", { name: "AI Not Active" });
    expect(link.tagName).toBe("A");
    expect(link.getAttribute("href")).toBe("/settings/ai");
    expect(link.className).toContain("btn-base");
    expect(link.querySelector("svg")).not.toBeNull();
    expect(link.querySelector("a")).toBeNull();
  });
});
