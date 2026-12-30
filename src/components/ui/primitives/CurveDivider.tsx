import { cn } from "@/components/ui/primitives/cn";

type CurveDividerProps = {
  tone: "cream" | "sand" | "ink" | "clay";
  shape?: "wave" | "arch";
  flip?: boolean;
  offset?: "none" | "drop";
};

const tones = {
  cream: "fill-cream",
  sand: "fill-sand-100",
  ink: "fill-ink-950",
  clay: "fill-clay-100",
};

const shapes = {
  wave: "M0,32 C240,64 480,0 720,24 C960,48 1200,56 1440,16 L1440,66 L0,66 Z",
  arch: "M0,66 L0,40 C480,-24 960,-24 1440,40 L1440,66 L0,66 Z",
};

export function CurveDivider({
  tone,
  shape = "wave",
  flip = false,
  offset = "none",
}: CurveDividerProps) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1440 64"
      preserveAspectRatio="none"
      className={cn(
        "pointer-events-none block h-10 w-full overflow-visible sm:h-16",
        flip && "-scale-y-100",
        offset === "drop" && "relative z-10 translate-y-full",
      )}
    >
      <path className={tones[tone]} d={shapes[shape]} />
    </svg>
  );
}
