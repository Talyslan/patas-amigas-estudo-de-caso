import type { ReactNode } from "react";
import { cn } from "@/components/ui/primitives/cn";
import { CurveDivider } from "@/components/ui/primitives/CurveDivider";

type SectionCurve = {
  tone: "cream" | "sand" | "ink" | "clay";
  shape?: "wave" | "arch";
  flip?: boolean;
  offset?: "none" | "drop";
};

type SectionProps = {
  children: ReactNode;
  id?: string;
  tone?: "plain" | "muted" | "dark" | "accent";
  spacing?: "tight" | "compact" | "default" | "large" | "xl";
  grain?: boolean;
  bottomCurve?: SectionCurve;
  className?: string;
};

const tones = {
  plain: "bg-cream text-ink-900",
  muted: "bg-sand-100 text-ink-900",
  dark: "bg-ink-950 text-cream",
  accent: "bg-clay-100 text-ink-900",
};

const spacings = {
  tight: "py-8",
  compact: "py-12",
  default: "py-20",
  large: "py-28",
  xl: "py-32 lg:py-40",
};

export function Section({
  children,
  id,
  tone = "plain",
  spacing = "default",
  grain = false,
  bottomCurve,
  className,
}: SectionProps) {
  return (
    <section
      id={id}
      className={cn(
        "relative w-full scroll-mt-24 overflow-x-clip",
        tones[tone],
        tone === "muted" && grain && "surface-grain",
        className,
      )}
    >
      <div className={cn("relative", spacings[spacing])}>{children}</div>
      {bottomCurve ? (
        <div className="w-full">
          <CurveDivider
            tone={bottomCurve.tone}
            shape={bottomCurve.shape}
            flip={bottomCurve.flip}
            offset={bottomCurve.offset}
          />
        </div>
      ) : null}
    </section>
  );
}
