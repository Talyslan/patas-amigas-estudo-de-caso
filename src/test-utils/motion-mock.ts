import { createElement, type ReactNode } from "react";
import { vi } from "vitest";

type MotionDivProps = {
  children?: ReactNode;
  className?: string;
};

export type AnimateOptions = {
  duration?: number;
  ease?: string;
  onUpdate?: (latest: number) => void;
  onComplete?: () => void;
};

export type AnimationControls = {
  stop: () => void;
};

export const stopMock = vi.fn();

type AnimateFunction = (from: number, to: number, options?: AnimateOptions) => AnimationControls;

export const animateMock = vi.fn<AnimateFunction>(() => ({ stop: stopMock }));

export const animate = (from: number, to: number, options?: AnimateOptions) =>
  animateMock(from, to, options);

export const motion = {
  div: ({ children, className }: MotionDivProps) => createElement("div", { className }, children),
  span: ({ children, className }: MotionDivProps) => createElement("span", { className }, children),
};
