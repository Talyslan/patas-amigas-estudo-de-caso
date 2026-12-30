import { cn } from "@/components/ui/primitives/cn";

type DividerProps = {
  tone?: "default" | "inverted";
};

const tones = {
  default: "border-ink-100",
  inverted: "border-cream/15",
};

export function Divider({ tone = "default" }: DividerProps) {
  return (
    <hr role="presentation" aria-hidden="true" className={cn("w-full border-t", tones[tone])} />
  );
}
