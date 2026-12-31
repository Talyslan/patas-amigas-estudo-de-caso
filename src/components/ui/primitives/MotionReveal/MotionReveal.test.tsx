import "@testing-library/jest-dom/vitest";
import type { ReactNode } from "react";
import { render, screen } from "@testing-library/react";
import { renderToString } from "react-dom/server";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { MotionReveal } from "@/components/ui/primitives/MotionReveal/MotionReveal";

type MotionDivProps = {
  children?: ReactNode;
  className?: string;
  initial?: Record<string, unknown> | false;
  animate?: Record<string, unknown>;
  whileInView?: Record<string, unknown>;
  transition?: Record<string, unknown>;
  viewport?: Record<string, unknown>;
};

const motionState = vi.hoisted(() => ({ props: [] as MotionDivProps[] }));

vi.mock("motion/react", async () => {
  const { createElement } = await import("react");
  return {
    motion: {
      div: (props: MotionDivProps) => {
        motionState.props.push(props);
        const { initial } = props;
        const style =
          initial && typeof initial === "object"
            ? {
                opacity: Number(initial.opacity),
                transform: `translate(${String(initial.x)}px, ${String(initial.y)}px) scale(${String(initial.scale)})`,
              }
            : undefined;
        return createElement("div", { className: props.className, style }, props.children);
      },
    },
  };
});

beforeEach(() => {
  motionState.props.length = 0;
});

const target = { opacity: 1, x: 0, y: 0, scale: 1 };

describe("MotionReveal primitive", () => {
  it.each([
    ["up", { opacity: 0, x: 0, y: 20, scale: 1 }],
    ["left", { opacity: 0, x: -20, y: 0, scale: 1 }],
    ["right", { opacity: 0, x: 20, y: 0, scale: 1 }],
    ["scale", { opacity: 0, x: 0, y: 0, scale: 0.96 }],
    ["none", { opacity: 0, x: 0, y: 0, scale: 1 }],
  ] as const)("maps %s direction to the expected initial offset", (direction, initial) => {
    render(
      <MotionReveal direction={direction}>
        <p>Direção</p>
      </MotionReveal>,
    );

    expect(motionState.props[0]?.initial).toEqual(initial);
  });

  it("reveals on view with once viewport and default timing", () => {
    render(
      <MotionReveal>
        <p>Scroll</p>
      </MotionReveal>,
    );

    expect(screen.getByText("Scroll")).toBeInTheDocument();
    const props = motionState.props[0];
    expect(props?.whileInView).toEqual(target);
    expect(props?.animate).toBeUndefined();
    expect(props?.viewport).toEqual({ once: true, margin: "-80px" });
    expect(props?.transition).toEqual({ duration: 0.6, delay: 0, ease: [0.22, 1, 0.36, 1] });
  });

  it("uses animate without an initial hidden state when immediate", () => {
    render(
      <MotionReveal immediate direction="scale" duration={0.4} delay={0.2}>
        <p>Imediato</p>
      </MotionReveal>,
    );

    expect(screen.getByText("Imediato")).toBeInTheDocument();
    const props = motionState.props[0];
    expect(props?.initial).toBe(false);
    expect(props?.animate).toEqual(target);
    expect(props?.whileInView).toBeUndefined();
    expect(props?.viewport).toBeUndefined();
    expect(props?.transition).toEqual({ duration: 0.4, delay: 0.2, ease: [0.22, 1, 0.36, 1] });
  });

  it("keeps immediate content visible in SSR markup", () => {
    const html = renderToString(
      <MotionReveal immediate direction="left">
        <p>Visível</p>
      </MotionReveal>,
    );

    expect(html).toContain("Visível");
    expect(html).not.toContain("opacity:0");
    expect(html).not.toContain("translate(");
  });

  it("keeps scroll reveals hidden in SSR markup until they enter the viewport", () => {
    const html = renderToString(
      <MotionReveal direction="up">
        <p>Oculto</p>
      </MotionReveal>,
    );

    expect(html).toContain("Oculto");
    expect(html).toContain("opacity:0");
    expect(html).not.toContain("opacity:1");
  });

  it("forces visibility under prefers-reduced-motion", () => {
    render(
      <MotionReveal direction="up">
        <p>Estático</p>
      </MotionReveal>,
    );

    const wrapper = screen.getByText("Estático").parentElement;
    expect(wrapper).toHaveClass("motion-reduce:opacity-100!");
    expect(wrapper).toHaveClass("motion-reduce:transform-none!");
    expect(wrapper).not.toHaveClass("opacity-0");
  });

  it("keeps consumer className alongside reduced-motion overrides", () => {
    render(
      <MotionReveal className="mt-4">
        <p>Com classe</p>
      </MotionReveal>,
    );

    const wrapper = screen.getByText("Com classe").parentElement;
    expect(wrapper).toHaveClass("mt-4");
    expect(wrapper).toHaveClass("motion-reduce:opacity-100!");
  });

  it("fills the parent height when fill is enabled", () => {
    render(
      <MotionReveal fill>
        <p>Altura</p>
      </MotionReveal>,
    );

    const wrapper = screen.getByText("Altura").parentElement;
    expect(wrapper).toHaveClass("h-full");
    expect(wrapper).toHaveClass("motion-reduce:opacity-100!");
  });

  it("omits full height by default", () => {
    render(
      <MotionReveal>
        <p>Automática</p>
      </MotionReveal>,
    );

    expect(screen.getByText("Automática").parentElement).not.toHaveClass("h-full");
  });
});
