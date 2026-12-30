import type { ReactNode } from "react";
import { cn } from "@/components/ui/primitives/cn";

type ContainerProps = {
  children: ReactNode;
  className?: string;
};

export function Container({ children, className }: ContainerProps) {
  return <div className={cn("mx-auto w-full max-w-[1600px] px-6", className)}>{children}</div>;
}
