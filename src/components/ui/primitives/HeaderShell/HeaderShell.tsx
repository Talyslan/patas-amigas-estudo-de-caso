import type { ReactNode } from "react";
import { cva } from "class-variance-authority";
import { Container } from "@/components/ui/primitives/Container/Container";

export type HeaderSurface = "solid" | "transparent";

const headerShellVariants = cva(
  "sticky top-0 z-40 flex h-[4.5rem] items-center border-b transition duration-300 ease-out motion-reduce:transition-none",
  {
    variants: {
      surface: {
        solid: "border-ink-100 bg-cream/95 backdrop-blur-sm",
        transparent: "border-transparent bg-transparent backdrop-blur-none",
      },
    },
    defaultVariants: {
      surface: "solid",
    },
  },
);

type HeaderShellProps = {
  children: ReactNode;
  panel?: ReactNode;
  surface?: HeaderSurface;
};

export function HeaderShell({ children, panel, surface }: HeaderShellProps) {
  return (
    <header className={headerShellVariants({ surface })}>
      <Container>{children}</Container>
      {panel ? <div className="absolute inset-x-0 top-full z-40">{panel}</div> : null}
    </header>
  );
}
