import { act, renderHook } from "@testing-library/react";
import { createElement } from "react";
import { renderToString } from "react-dom/server";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { useScrolledPastTop } from "@/features/shell/hooks/useScrolledPastTop/useScrolledPastTop";

function setScrollY(value: number) {
  Object.defineProperty(window, "scrollY", {
    configurable: true,
    writable: true,
    value,
  });
}

function dispatchScroll() {
  act(() => {
    window.dispatchEvent(new Event("scroll"));
  });
}

function ScrolledProbe() {
  return createElement("output", null, useScrolledPastTop() ? "solid" : "transparent");
}

beforeEach(() => {
  setScrollY(0);
});

afterEach(() => {
  setScrollY(0);
  vi.restoreAllMocks();
});

describe("useScrolledPastTop hook", () => {
  it("starts false at the top of the page", () => {
    const { result } = renderHook(() => useScrolledPastTop());

    expect(result.current).toBe(false);
  });

  it("becomes true after scrolling past the top", () => {
    const { result } = renderHook(() => useScrolledPastTop());

    setScrollY(120);
    dispatchScroll();

    expect(result.current).toBe(true);
  });

  it("returns to false when scrolling back to the top", () => {
    const { result } = renderHook(() => useScrolledPastTop());

    setScrollY(120);
    dispatchScroll();
    expect(result.current).toBe(true);

    setScrollY(0);
    dispatchScroll();

    expect(result.current).toBe(false);
  });

  it("stays true across subsequent scroll events while past the top", () => {
    const { result } = renderHook(() => useScrolledPastTop());

    setScrollY(10);
    dispatchScroll();
    expect(result.current).toBe(true);

    setScrollY(320);
    dispatchScroll();
    expect(result.current).toBe(true);

    setScrollY(48);
    dispatchScroll();
    expect(result.current).toBe(true);
  });

  it("uses the false server snapshot during server rendering even when scrolled", () => {
    setScrollY(240);

    const html = renderToString(createElement(ScrolledProbe));

    expect(html).toContain("transparent");
    expect(html).not.toContain("solid");
  });

  it("subscribes to scroll passively and removes the listener on unmount", () => {
    const addSpy = vi.spyOn(window, "addEventListener");
    const removeSpy = vi.spyOn(window, "removeEventListener");

    const { unmount } = renderHook(() => useScrolledPastTop());

    const addCall = addSpy.mock.calls.find(([type]) => type === "scroll");
    expect(addCall).toBeDefined();
    expect(addCall?.[2]).toEqual({ passive: true });
    const listener = addCall?.[1];

    unmount();

    const removeCall = removeSpy.mock.calls.find(([type]) => type === "scroll");
    expect(removeCall).toBeDefined();
    expect(removeCall?.[1]).toBe(listener);
    expect(removeCall?.[2]).toBeUndefined();
  });
});
