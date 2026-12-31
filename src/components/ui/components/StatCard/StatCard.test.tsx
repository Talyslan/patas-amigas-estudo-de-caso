import "@testing-library/jest-dom/vitest";
import { render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { StatCard } from "@/components/ui/components/StatCard/StatCard";
import { animateMock, type AnimateOptions } from "@/test-utils/motion-mock";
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
  animateMock.mockImplementation(() => ({ stop: vi.fn() }));
});

afterEach(() => {
  intersectionObserver?.restore();
  intersectionObserver = undefined;
  matchMedia?.restore();
  matchMedia = undefined;
});

describe("StatCard component", () => {
  it("renders the final value, label, decorative icon and full height", () => {
    const { container } = render(
      <StatCard value="+45" label="cães acolhidos e cuidados" icon="★" />,
    );

    expect(screen.getByText("+45")).toBeInTheDocument();
    expect(screen.getByText("cães acolhidos e cuidados")).toBeInTheDocument();
    expect(screen.getByText("★")).toHaveAttribute("aria-hidden", "true");
    expect(container.firstElementChild).toHaveClass("h-full");
  });

  it("supports dark tone and suffix values", () => {
    const { container } = render(
      <StatCard value="80+" label="voluntários apaixonados" tone="dark" />,
    );

    expect(screen.getByText("80+")).toBeInTheDocument();
    expect(container.firstElementChild).toHaveClass("bg-ink-900");
  });

  it("integrates CountUp with parsed prefix and suffix", () => {
    intersectionObserver = installIntersectionObserverMock();
    matchMedia = installMatchMediaMock(false);
    const { container } = render(<StatCard value="+320" label="adoções" />);

    const visible = container.querySelector(".tabular-nums") as HTMLElement;
    expect(visible.textContent).toBe("+320");
    intersectionObserver.trigger(true);

    expect(animateMock).toHaveBeenCalledWith(0, 320, expect.objectContaining({ ease: "easeOut" }));
    const options = animateMock.mock.calls[0]?.[2] as AnimateOptions;
    options.onUpdate?.(160);
    expect(visible.textContent).toBe("+160");
    options.onComplete?.();
    expect(visible.textContent).toBe("+320");
  });
});
