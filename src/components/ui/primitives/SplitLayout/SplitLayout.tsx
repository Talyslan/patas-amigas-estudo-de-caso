import type { ReactNode } from "react";
import { cn } from "@/components/ui/primitives/cn";

type SplitLayoutRatio = "even" | "wide" | "sidebar";

type SplitLayoutProps = {
  media: ReactNode;
  mediaSide?: "left" | "right";
  ratio?: SplitLayoutRatio;
  align?: "start" | "center";
  mediaSticky?: boolean;
  children: ReactNode;
};

const aligns = {
  start: "items-start",
  center: "items-center",
};

const columns: Record<SplitLayoutRatio, Record<"left" | "right", string>> = {
  even: { left: "md:grid-cols-2", right: "md:grid-cols-2" },
  wide: { left: "md:grid-cols-[7fr_5fr]", right: "md:grid-cols-[5fr_7fr]" },
  sidebar: {
    left: "lg:grid-cols-[22rem_1fr]",
    right: "lg:grid-cols-[1fr_22rem]",
  },
};

const orderBreakpoints: Record<SplitLayoutRatio, string> = {
  even: "md",
  wide: "md",
  sidebar: "lg",
};

export function SplitLayout({
  media,
  mediaSide = "left",
  ratio = "even",
  align = "start",
  mediaSticky = false,
  children,
}: SplitLayoutProps) {
  const breakpoint = orderBreakpoints[ratio];
  const mediaOrder = mediaSide === "left" ? `${breakpoint}:order-1` : `${breakpoint}:order-2`;
  const contentOrder = mediaSide === "left" ? `${breakpoint}:order-2` : `${breakpoint}:order-1`;
  return (
    <div
      className={cn(
        "grid grid-cols-1 gap-8 md:gap-12 lg:gap-16",
        columns[ratio][mediaSide],
        aligns[align],
      )}
    >
      <div
        className={cn("min-w-0", mediaOrder, mediaSticky && "lg:sticky lg:top-24 lg:self-start")}
      >
        {media}
      </div>
      <div className={cn("min-w-0", contentOrder)}>{children}</div>
    </div>
  );
}
