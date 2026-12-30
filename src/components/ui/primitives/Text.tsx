import type { ReactNode } from "react";
import { cn } from "@/components/ui/primitives/cn";

type TextProps = {
  children: ReactNode;
  as?: "p" | "span" | "div" | "small" | "strong" | "em" | "blockquote";
  size?: "xs" | "sm" | "md" | "lg" | "xl" | "2xl" | "3xl" | "display";
  tone?:
    "default" | "muted" | "inverted" | "invertedMuted" | "accent" | "clayLight" | "moss" | "clay";
  weight?: "regular" | "medium" | "semibold" | "bold";
  font?: "sans" | "display";
  align?: "left" | "center" | "right";
  transform?: "none" | "uppercase";
  tracking?: "normal" | "wide" | "eyebrow";
  wrap?: "normal" | "breakWords" | "breakAll";
  ariaHidden?: boolean;
  className?: string;
};

const sizes = {
  xs: "text-xs",
  sm: "text-sm",
  md: "text-base",
  lg: "text-lg",
  xl: "text-xl",
  "2xl": "text-2xl leading-tight",
  "3xl": "text-3xl leading-tight",
  display: "text-[clamp(2.75rem,5vw,4rem)] leading-[1.1]",
};

const textShadow = "[text-shadow:0_1px_3px_rgb(23_17_15/0.85)]";

const tones = {
  default: "text-ink-900",
  muted: "text-ink-500",
  inverted: `text-cream ${textShadow}`,
  invertedMuted: `text-cream/70 ${textShadow}`,
  accent: "text-clay-600",
  clayLight: "text-clay-200",
  moss: "text-moss-600",
  clay: "text-clay-600",
};

const weights = {
  regular: "font-normal",
  medium: "font-medium",
  semibold: "font-semibold",
  bold: "font-bold",
};

const fonts = {
  sans: "font-sans",
  display: "font-display",
};

const aligns = {
  left: "text-left",
  center: "text-center",
  right: "text-right",
};

const transforms = {
  none: "",
  uppercase: "uppercase leading-[1.25]",
};

const trackings = {
  normal: "",
  wide: "tracking-wide",
  eyebrow: "tracking-[0.2em]",
};

const wraps = {
  normal: "",
  breakWords: "min-w-0 break-words",
  breakAll: "min-w-0 break-all",
};

const tags = {
  p: "p",
  span: "span",
  div: "div",
  strong: "strong",
  em: "em",
  small: "small",
  blockquote: "blockquote",
} as const;

export function Text({
  children,
  as = "p",
  size = "md",
  tone = "default",
  weight = "regular",
  font = "sans",
  align = "left",
  transform = "none",
  tracking = "normal",
  wrap = "normal",
  ariaHidden = false,
  className,
}: TextProps) {
  const Tag = tags[as];
  return (
    <Tag
      aria-hidden={ariaHidden ? true : undefined}
      className={cn(
        "leading-relaxed transition-colors duration-300 motion-reduce:transition-none",
        sizes[size],
        fonts[font],
        tones[tone],
        weights[weight],
        aligns[align],
        transforms[transform],
        trackings[tracking],
        wraps[wrap],
        className,
      )}
    >
      {children}
    </Tag>
  );
}
