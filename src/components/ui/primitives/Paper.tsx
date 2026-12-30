import type { ReactNode } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/components/ui/primitives/cn";

const paperVariants = cva("rounded-card", {
  variants: {
    tone: {
      default: "border border-ink-100 bg-cream",
      muted: "border border-ink-100 bg-sand-100",
      dark: "bg-ink-900 text-cream",
      outline: "border border-ink-200 bg-transparent",
    },
    padding: {
      none: "p-0",
      sm: "p-4",
      md: "p-6",
      lg: "p-8",
    },
    hover: {
      none: "",
      lift: "transition-[box-shadow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:shadow-editorial motion-reduce:transition-none",
    },
    position: {
      static: "",
      relative: "relative",
    },
    height: {
      auto: "",
      full: "h-full",
    },
    overflow: {
      visible: "",
      hidden: "overflow-hidden",
    },
  },
  defaultVariants: {
    tone: "default",
    padding: "md",
    hover: "none",
    position: "static",
    height: "auto",
    overflow: "visible",
  },
});

type PaperProps = VariantProps<typeof paperVariants> & {
  children: ReactNode;
  as?: "div" | "article" | "section" | "aside";
  className?: string;
};

const tags = {
  div: "div",
  article: "article",
  section: "section",
  aside: "aside",
} as const;

export function Paper({
  children,
  tone,
  padding,
  hover,
  position,
  height,
  overflow,
  as = "div",
  className,
}: PaperProps) {
  const Tag = tags[as];
  return (
    <Tag
      className={cn(
        paperVariants({ tone, padding, hover, position, height, overflow }),
        className,
      )}
    >
      {children}
    </Tag>
  );
}
