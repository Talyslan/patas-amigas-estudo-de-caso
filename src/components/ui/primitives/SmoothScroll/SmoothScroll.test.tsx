import "@testing-library/jest-dom/vitest";
import { render } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { SmoothScroll } from "@/components/ui/primitives/SmoothScroll/SmoothScroll";
import { installMatchMediaMock, type MatchMediaMockController } from "@/test-utils/observers";

const lenisState = vi.hoisted(() => {
  const construct = vi.fn();
  const destroy = vi.fn();
  class LenisMock {
    constructor(options: unknown) {
      construct(options);
    }
    destroy = destroy;
  }
  return { construct, destroy, LenisMock };
});

vi.mock("lenis", () => ({ default: lenisState.LenisMock }));
vi.mock("lenis/dist/lenis.css", () => ({}));

let matchMedia: MatchMediaMockController | undefined;

beforeEach(() => {
  lenisState.construct.mockClear();
  lenisState.destroy.mockClear();
});

afterEach(() => {
  matchMedia?.restore();
  matchMedia = undefined;
});

describe("SmoothScroll primitive", () => {
  it("initializes Lenis with the expected options and destroys it on unmount", () => {
    matchMedia = installMatchMediaMock(false);
    const { container, unmount } = render(<SmoothScroll />);

    expect(lenisState.construct).toHaveBeenCalledTimes(1);
    expect(lenisState.construct).toHaveBeenCalledWith({
      autoRaf: true,
      lerp: 0.1,
      smoothWheel: true,
      anchors: false,
      respectReducedMotion: true,
    });
    expect(container.firstElementChild).toHaveAttribute("aria-hidden", "true");
    expect(container.firstElementChild).toHaveAttribute("hidden");

    unmount();

    expect(lenisState.destroy).toHaveBeenCalledTimes(1);
  });

  it("skips initialization when reduced motion is preferred", () => {
    matchMedia = installMatchMediaMock(true);
    const { unmount } = render(<SmoothScroll />);

    expect(matchMedia.matchesMock).toHaveBeenCalledWith("(prefers-reduced-motion: reduce)");
    expect(lenisState.construct).not.toHaveBeenCalled();

    unmount();

    expect(lenisState.destroy).not.toHaveBeenCalled();
  });

  it("skips initialization when matchMedia is unavailable", () => {
    const descriptor = Object.getOwnPropertyDescriptor(window, "matchMedia");
    delete (window as { matchMedia?: typeof window.matchMedia }).matchMedia;

    const { unmount } = render(<SmoothScroll />);

    expect(lenisState.construct).not.toHaveBeenCalled();

    unmount();
    if (descriptor) {
      Object.defineProperty(window, "matchMedia", descriptor);
    }
  });

  it("ignores environment failures from Lenis", () => {
    matchMedia = installMatchMediaMock(false);
    lenisState.construct.mockImplementationOnce(() => {
      throw new Error("ResizeObserver missing");
    });

    const { unmount } = render(<SmoothScroll />);

    expect(lenisState.construct).toHaveBeenCalledTimes(1);
    expect(() => unmount()).not.toThrow();
    expect(lenisState.destroy).not.toHaveBeenCalled();
  });
});
