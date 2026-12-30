import type { ReactNode } from "react";
import { cn } from "@/components/ui/primitives/cn";

type OverlayProps = {
  children: ReactNode;
  placement?: "top-end" | "top-start" | "bottom-end" | "bottom-start";
};

const placements = {
  "top-end": "top-3 right-3",
  "top-start": "top-3 left-3",
  "bottom-end": "bottom-3 right-3",
  "bottom-start": "bottom-3 left-3",
};

export function Overlay({ children, placement = "top-end" }: OverlayProps) {
  return <div className={cn("absolute z-20", placements[placement])}>{children}</div>;
}
