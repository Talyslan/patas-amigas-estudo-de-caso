"use client";

import type { ReactNode } from "react";
import { motion } from "motion/react";

type MotionRevealProps = {
  children: ReactNode;
  delay?: number;
  duration?: number;
  direction?: "up" | "left" | "right" | "scale" | "none";
  immediate?: boolean;
  fill?: boolean;
  className?: string;
};

const offsets = {
  up: { x: 0, y: 20, scale: 1 },
  left: { x: -20, y: 0, scale: 1 },
  right: { x: 20, y: 0, scale: 1 },
  scale: { x: 0, y: 0, scale: 0.96 },
  none: { x: 0, y: 0, scale: 1 },
};

const reducedMotionClasses = "motion-reduce:opacity-100! motion-reduce:transform-none!";

export function MotionReveal({
  children,
  delay = 0,
  duration = 0.6,
  direction = "up",
  immediate = false,
  fill = false,
  className,
}: MotionRevealProps) {
  const offset = offsets[direction];
  const target = { opacity: 1, x: 0, y: 0, scale: 1 };
  const resolvedClassName = [reducedMotionClasses, fill && "h-full", className]
    .filter(Boolean)
    .join(" ");

  return (
    <motion.div
      className={resolvedClassName}
      {...(immediate
        ? { initial: false, animate: target }
        : {
            initial: { opacity: 0, ...offset },
            whileInView: target,
            viewport: { once: true, margin: "-80px" },
          })}
      transition={{ duration, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
