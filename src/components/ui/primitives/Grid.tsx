import type { ReactNode } from "react";
import { cn } from "@/components/ui/primitives/cn";

type GridProps = {
  children: ReactNode;
  cols?: "one" | "two" | "three" | "four" | "fourWide" | "five" | "auto" | "twoWide";
  gap?: "sm" | "md" | "lg";
  rows?: "auto" | "equal";
  className?: string;
};

const cols = {
  one: "grid-cols-1",
  two: "grid-cols-1 md:grid-cols-2",
  three: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3",
  four: "grid-cols-2 md:grid-cols-4",
  fourWide: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4",
  five: "grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5",
  auto: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4",
  twoWide: "grid-cols-1 md:grid-cols-[5fr_7fr]",
};

const gaps = {
  sm: "gap-4",
  md: "gap-6",
  lg: "gap-10",
};

const rowStyles = {
  auto: "",
  equal: "auto-rows-fr",
};

export function Grid({
  children,
  cols: columns = "three",
  gap = "md",
  rows = "auto",
  className,
}: GridProps) {
  return (
    <div
      className={cn(
        "grid [&>*]:min-w-0",
        cols[columns],
        gaps[gap],
        rowStyles[rows],
        className,
      )}
    >
      {children}
    </div>
  );
}
