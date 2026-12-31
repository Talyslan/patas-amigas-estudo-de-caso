"use client";

import { useCallback } from "react";
import Lenis from "lenis";
import "lenis/dist/lenis.css";

export function SmoothScroll() {
  const attachRef = useCallback((node: HTMLDivElement | null) => {
    if (!node) return;
    if (typeof window === "undefined") return;
    if (
      typeof window.matchMedia !== "function" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }
    try {
      const lenis = new Lenis({
        autoRaf: true,
        lerp: 0.1,
        smoothWheel: true,
        anchors: false,
        respectReducedMotion: true,
      });
      return () => {
        lenis.destroy();
      };
    } catch {
      return;
    }
  }, []);

  return <div ref={attachRef} aria-hidden="true" hidden />;
}
