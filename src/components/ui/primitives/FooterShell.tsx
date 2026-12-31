import type { ReactNode } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { Container } from "@/components/ui/primitives/Container/Container";

const footerShellVariants = cva("w-full", {
  variants: {
    spacing: {
      none: "",
      default: "py-10",
      large: "py-16 sm:py-20",
    },
    tone: {
      default: "border-t border-ink-100 bg-cream text-ink-900",
      dark: "bg-ink-950 text-cream",
    },
  },
  defaultVariants: {
    spacing: "default",
    tone: "default",
  },
});

type FooterShellProps = VariantProps<typeof footerShellVariants> & {
  children: ReactNode;
  contained?: boolean;
};

export function FooterShell({ children, spacing, tone, contained = true }: FooterShellProps) {
  return (
    <footer className={footerShellVariants({ spacing, tone })}>
      {contained ? <Container>{children}</Container> : children}
    </footer>
  );
}
