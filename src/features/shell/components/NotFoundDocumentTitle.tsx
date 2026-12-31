"use client";

import { useSyncExternalStore } from "react";
import { usePathname } from "next/navigation";
import { dogNotFoundTitle, siteTitle } from "@/features/shell/data/site";

const readTitle = () =>
  typeof window !== "undefined" && window.location.pathname.startsWith("/caes/")
    ? dogNotFoundTitle
    : siteTitle;

const applyTitle = () => {
  const title = readTitle();
  if (document.title !== title) {
    document.title = title;
  }
};

const subscribe = () => {
  applyTitle();
  const observer = new MutationObserver(applyTitle);
  observer.observe(document.head, { childList: true, subtree: true, characterData: true });
  return () => observer.disconnect();
};

export function NotFoundDocumentTitle() {
  usePathname();
  useSyncExternalStore(subscribe, readTitle, () => siteTitle);

  return null;
}
