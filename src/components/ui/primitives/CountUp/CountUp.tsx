"use client";

import { useCallback, useRef } from "react";
import { animate } from "motion/react";
import { formatCountValue } from "@/lib/count-value/count-value";

type CountUpProps = {
  value: number;
  prefix?: string;
  suffix?: string;
  duration?: number;
};

export function CountUp({ value, prefix = "", suffix = "", duration = 1.2 }: CountUpProps) {
  const finalText = formatCountValue({ prefix, value, suffix }, value);
  const accessibleRef = useRef<HTMLSpanElement | null>(null);

  const attachRef = useCallback(
    (node: HTMLSpanElement | null) => {
      if (!node) return;
      node.textContent = finalText;
      node.removeAttribute("aria-hidden");

      if (typeof window === "undefined") return;
      if (
        typeof window.matchMedia === "function" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ) {
        return;
      }
      if (typeof IntersectionObserver === "undefined") {
        return;
      }

      let cancelled = false;
      let stopAnimation: (() => void) | null = null;
      const parsed = { prefix, value, suffix };

      const observer = new IntersectionObserver(
        (entries, currentObserver) => {
          const entry = entries[0];
          if (!entry?.isIntersecting) return;
          currentObserver.disconnect();
          node.setAttribute("aria-hidden", "true");
          node.textContent = formatCountValue(parsed, 0);
          if (accessibleRef.current) {
            accessibleRef.current.textContent = finalText;
          }
          const controls = animate(0, value, {
            duration,
            ease: "easeOut",
            onUpdate: (latest) => {
              if (cancelled) return;
              node.textContent = formatCountValue(parsed, latest);
            },
            onComplete: () => {
              if (cancelled) return;
              node.textContent = finalText;
              node.removeAttribute("aria-hidden");
              if (accessibleRef.current) {
                accessibleRef.current.textContent = "";
              }
            },
          });
          stopAnimation = () => controls.stop();
        },
        { threshold: 0.2 },
      );
      observer.observe(node);

      return () => {
        cancelled = true;
        observer.disconnect();
        stopAnimation?.();
        node.textContent = finalText;
        node.removeAttribute("aria-hidden");
        if (accessibleRef.current) {
          accessibleRef.current.textContent = "";
        }
      };
    },
    [duration, finalText, prefix, suffix, value],
  );

  return (
    <span>
      <span ref={attachRef} className="tabular-nums">
        {finalText}
      </span>
      <span ref={accessibleRef} className="sr-only" />
    </span>
  );
}
