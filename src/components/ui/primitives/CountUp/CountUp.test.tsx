import "@testing-library/jest-dom/vitest";
import { render, screen } from "@testing-library/react";
import { renderToString } from "react-dom/server";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { CountUp } from "@/components/ui/primitives/CountUp/CountUp";
import { animateMock, stopMock, type AnimateOptions } from "@/test-utils/motion-mock";
import {
  installIntersectionObserverMock,
  installMatchMediaMock,
  type IntersectionObserverMockController,
  type MatchMediaMockController,
} from "@/test-utils/observers";

vi.mock("motion/react", async () => await import("@/test-utils/motion-mock"));

let intersectionObserver: IntersectionObserverMockController | undefined;
let matchMedia: MatchMediaMockController | undefined;

beforeEach(() => {
  animateMock.mockClear();
  stopMock.mockClear();
  animateMock.mockImplementation(() => ({ stop: stopMock }));
});

afterEach(() => {
  intersectionObserver?.restore();
  intersectionObserver = undefined;
  matchMedia?.restore();
  matchMedia = undefined;
});

describe("CountUp primitive", () => {
  it("renders the final value on the server", () => {
    const html = renderToString(<CountUp value={45} prefix="+" suffix="%" />);

    expect(html).toContain("+45%");
  });

  it.each([
    ["+45", "45"],
    ["80+", "80"],
    ["12", "12"],
  ])("shows the final value without IntersectionObserver for %s", (display, value) => {
    render(
      <CountUp
        value={Number(value)}
        prefix={display.startsWith("+") ? "+" : ""}
        suffix={display.endsWith("+") ? "+" : ""}
      />,
    );

    expect(screen.getByText(display)).toBeInTheDocument();
    expect(animateMock).not.toHaveBeenCalled();
  });

  it("animates from zero when the counter scrolls into view", () => {
    intersectionObserver = installIntersectionObserverMock();
    matchMedia = installMatchMediaMock(false);
    const { container } = render(<CountUp value={45} prefix="+" suffix="%" duration={2} />);

    const visible = container.querySelector(".tabular-nums") as HTMLElement;
    const accessible = container.querySelector(".sr-only") as HTMLElement;
    expect(visible.textContent).toBe("+45%");
    expect(intersectionObserver.instances).toHaveLength(1);
    expect(intersectionObserver.instances[0].observe).toHaveBeenCalledWith(visible);

    intersectionObserver.trigger(false);
    expect(animateMock).not.toHaveBeenCalled();
    expect(visible.textContent).toBe("+45%");

    intersectionObserver.trigger(true);
    expect(visible).toHaveAttribute("aria-hidden", "true");
    expect(visible.textContent).toBe("+0%");
    expect(accessible.textContent).toBe("+45%");
    expect(intersectionObserver.instances[0].disconnect).toHaveBeenCalled();
    expect(animateMock).toHaveBeenCalledTimes(1);
    expect(animateMock).toHaveBeenCalledWith(
      0,
      45,
      expect.objectContaining({ duration: 2, ease: "easeOut" }),
    );

    const options = animateMock.mock.calls[0]?.[2] as AnimateOptions;
    options.onUpdate?.(23.4);
    expect(visible.textContent).toBe("+23%");

    options.onComplete?.();
    expect(visible.textContent).toBe("+45%");
    expect(visible).not.toHaveAttribute("aria-hidden");
    expect(accessible.textContent).toBe("");
  });

  it("skips the animation and observer for reduced motion", () => {
    intersectionObserver = installIntersectionObserverMock();
    matchMedia = installMatchMediaMock(true);
    render(<CountUp value={45} prefix="+" />);

    expect(screen.getByText("+45")).toBeInTheDocument();
    expect(intersectionObserver.instances).toHaveLength(0);
    expect(animateMock).not.toHaveBeenCalled();
  });

  it("stops the animation and restores the final text on cleanup", () => {
    intersectionObserver = installIntersectionObserverMock();
    matchMedia = installMatchMediaMock(false);
    const { container, unmount } = render(<CountUp value={45} prefix="+" />);

    const visible = container.querySelector(".tabular-nums") as HTMLElement;
    const accessible = container.querySelector(".sr-only") as HTMLElement;
    intersectionObserver.trigger(true);
    expect(visible).toHaveAttribute("aria-hidden", "true");

    unmount();

    expect(intersectionObserver.instances[0].disconnect).toHaveBeenCalled();
    expect(stopMock).toHaveBeenCalledTimes(1);
    expect(visible.textContent).toBe("+45");
    expect(visible).not.toHaveAttribute("aria-hidden");
    expect(accessible.textContent).toBe("");
  });
});
