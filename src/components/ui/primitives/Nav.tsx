import type { ReactNode } from "react";

type NavProps = {
  children: ReactNode;
  ariaLabel: string;
};

export function Nav({ children, ariaLabel }: NavProps) {
  return <nav aria-label={ariaLabel}>{children}</nav>;
}
