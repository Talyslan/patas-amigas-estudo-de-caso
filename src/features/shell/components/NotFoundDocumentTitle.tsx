"use client";

import { useSyncExternalStore } from "react";
import { usePathname } from "next/navigation";

type NotFoundDocumentTitleProps = {
  siteTitle: string;
  dogNotFoundTitle: string;
};

export function NotFoundDocumentTitle({ siteTitle, dogNotFoundTitle }: NotFoundDocumentTitleProps) {
  usePathname();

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

  useSyncExternalStore(subscribe, readTitle, () => siteTitle);

  return null;
}
