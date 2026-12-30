import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "@/components/ui/primitives/cn";

type StackProps = {
  children: ReactNode;
  direction?: "row" | "column" | "responsive";
  gap?: "none" | "xs" | "sm" | "md" | "lg" | "xl" | "2xl";
  align?: "start" | "center" | "end" | "stretch";
  justify?: "start" | "center" | "end" | "between";
  wrap?: boolean;
  grow?: boolean;
  shrink?: boolean;
  height?: "auto" | "header" | "full";
  hideOnMobile?: boolean;
  hideOnDesktop?: boolean;
  padding?: "none" | "sm" | "md" | "lg" | "top";
  ariaHidden?: boolean;
  className?: string;
  id?: string;
} & Omit<HTMLAttributes<HTMLDivElement>, "className" | "children" | "id">;

const directions = {
  row: "flex-row",
  column: "flex-col",
  responsive: "flex-col md:flex-row",
};

const gaps = {
  none: "gap-0",
  xs: "gap-1",
  sm: "gap-2",
  md: "gap-4",
  lg: "gap-8",
  xl: "gap-12",
  "2xl": "gap-16",
};

const aligns = {
  start: "items-start",
  center: "items-center",
  end: "items-end",
  stretch: "items-stretch",
};

const justifies = {
  start: "justify-start",
  center: "justify-center",
  end: "justify-end",
  between: "justify-between",
};

const heights = {
  auto: "",
  header: "h-[4.5rem]",
  full: "h-full",
};

const paddings = {
  none: "",
  sm: "px-2 pb-2",
  md: "p-6",
  lg: "p-8",
  top: "pt-2",
};

export function Stack({
  children,
  direction = "column",
  gap = "md",
  align = "stretch",
  justify = "start",
  wrap = false,
  grow = false,
  shrink = false,
  height = "auto",
  hideOnMobile = false,
  hideOnDesktop = false,
  padding = "none",
  ariaHidden = false,
  className,
  id,
  ...rest
}: StackProps) {
  return (
    <div
      id={id}
      aria-hidden={ariaHidden ? true : undefined}
      className={cn(
        "flex",
        directions[direction],
        gaps[gap],
        aligns[align],
        justifies[justify],
        heights[height],
        paddings[padding],
        wrap && "flex-wrap",
        grow && "min-w-0 flex-1",
        shrink && "shrink-0",
        hideOnMobile && "hidden md:flex",
        hideOnDesktop && "md:hidden",
        className,
      )}
      {...rest}
    >
      {children}
    </div>
  );
}
