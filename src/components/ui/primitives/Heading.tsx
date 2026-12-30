import type { ReactNode } from "react";
import { cn } from "@/components/ui/primitives/cn";

type HeadingProps = {
  children: ReactNode;
  level?: 1 | 2 | 3 | 4;
  size?: "default" | "display";
  tone?: "default" | "inverted" | "accent" | "muted";
  align?: "left" | "center";
  transform?: "none" | "uppercase";
  srOnly?: boolean;
  id?: string;
  className?: string;
};

const levels = {
  1: {
    tag: "h1",
    className:
      "font-display font-normal tracking-[0.01em] text-[clamp(3rem,8vw,7rem)] leading-[1.15]",
  },
  2: {
    tag: "h2",
    className:
      "font-display font-normal tracking-[0.01em] text-[clamp(2.25rem,5vw,4.5rem)] leading-[1.18]",
  },
  3: {
    tag: "h3",
    className: "font-sans font-bold text-xl leading-[1.25] sm:text-2xl",
  },
  4: {
    tag: "h4",
    className: "font-sans font-bold text-lg leading-[1.3]",
  },
} as const;

const displaySizes = {
  1: "font-display font-normal tracking-[0.01em] text-[clamp(3.5rem,9vw,8rem)] leading-[1.12]",
  2: "font-display font-normal tracking-[0.01em] text-[clamp(2.75rem,6vw,5.5rem)] leading-[1.15]",
  3: "font-display font-normal tracking-[0.01em] text-[clamp(2.25rem,4.5vw,4rem)] leading-[1.18]",
  4: "font-display font-normal tracking-[0.01em] text-[clamp(1.75rem,3.5vw,3rem)] leading-[1.22]",
} as const;

const tones = {
  default: "text-ink-900",
  inverted: "text-cream [text-shadow:0_1px_3px_rgb(23_17_15/0.85)]",
  accent: "text-clay-600",
  muted: "text-ink-500",
};

const aligns = {
  left: "text-left",
  center: "text-center",
};

const transforms = {
  none: "normal-case",
  uppercase: "uppercase",
};

export function Heading({
  children,
  level = 2,
  size = "default",
  tone = "default",
  align = "left",
  transform,
  srOnly = false,
  id,
  className,
}: HeadingProps) {
  const config = levels[level];
  const Tag = config.tag;
  const resolvedTransform = transform ?? (level <= 2 ? "uppercase" : "none");
  return (
    <Tag
      id={id}
      className={cn(
        config.className,
        size === "display" && displaySizes[level],
        tones[tone],
        aligns[align],
        transforms[resolvedTransform],
        srOnly && "sr-only",
        className,
      )}
    >
      {children}
    </Tag>
  );
}
