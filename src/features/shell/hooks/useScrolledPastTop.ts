"use client";

import { useSyncExternalStore } from "react";

function subscribeToScroll(notify: () => void) {
  if (typeof window === "undefined") {
    return () => {};
  }
  window.addEventListener("scroll", notify, { passive: true });
  return () => window.removeEventListener("scroll", notify);
}

function getScrolledPastTop() {
  if (typeof window === "undefined") {
    return false;
  }
  return window.scrollY > 0;
}

function getServerScrolledPastTop() {
  return false;
}

export function useScrolledPastTop() {
  return useSyncExternalStore(subscribeToScroll, getScrolledPastTop, getServerScrolledPastTop);
}
