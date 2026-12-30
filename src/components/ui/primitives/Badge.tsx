import type { ReactNode } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/components/ui/primitives/cn";

const badgeVariants = cva(
  "inline-flex items-center font-sans text-xs font-bold uppercase leading-tight tracking-wide",
  {
    variants: {
      tone: {
        clay: "bg-clay-100 text-clay-600",
        ochre: "bg-ochre-200 text-ink-900",
        moss: "bg-moss-100 text-moss-600",
        ink: "bg-ink-900 text-cream",
        neutral: "bg-ink-100 text-ink-700",
        inverted: "bg-ink-950/45 text-cream",
      },
      variant: {
        pill: "gap-1 rounded-pill px-3 py-1.5",
        bare: "gap-2",
      },
    },
    compoundVariants: [
      { variant: "bare", className: "bg-transparent p-0" },
      {
        variant: "bare",
        tone: "inverted",
        className: "[text-shadow:0_1px_3px_rgb(23_17_15/0.85)]",
      },
    ],
    defaultVariants: { tone: "neutral", variant: "pill" },
  },
);

type BadgeProps = VariantProps<typeof badgeVariants> & {
  children: ReactNode;
  className?: string;
};

export function Badge({ children, tone, variant, className }: BadgeProps) {
  return <span className={cn(badgeVariants({ tone, variant }), className)}>{children}</span>;
}
