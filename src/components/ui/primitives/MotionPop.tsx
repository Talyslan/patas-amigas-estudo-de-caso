"use client";

import type { ReactNode } from "react";
import { motion } from "motion/react";

type MotionPopProps = {
  children: ReactNode;
  trigger?: number;
};

export function MotionPop({ children, trigger = 0 }: MotionPopProps) {
  const rotate = trigger % 2 === 0 ? -12 : 12;
  return (
    <motion.span
      key={trigger}
      className="inline-flex"
      initial={trigger > 0 ? { scale: 0.55, rotate } : false}
      animate={{ scale: 1, rotate: 0 }}
      transition={{ type: "spring", stiffness: 520, damping: 14, mass: 0.7 }}
    >
      {children}
    </motion.span>
  );
}
