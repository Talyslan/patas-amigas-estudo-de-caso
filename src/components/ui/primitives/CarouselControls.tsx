import type { ReactNode } from "react";
import { Button } from "@/components/ui/primitives/Button/Button";
import { Stack } from "@/components/ui/primitives/Stack";
import { Text } from "@/components/ui/primitives/Text";

type CarouselControlsProps = {
  label: string;
  current: number;
  total: number;
  canPrev: boolean;
  canNext: boolean;
  onPrev: () => void;
  onNext: () => void;
  showControls: boolean;
  showCounter: boolean;
  tone?: "default" | "overlay";
  prevIcon?: ReactNode;
  nextIcon?: ReactNode;
};

export function CarouselControls({
  label,
  current,
  total,
  canPrev,
  canNext,
  onPrev,
  onNext,
  showControls,
  showCounter,
  tone = "default",
  prevIcon,
  nextIcon,
}: CarouselControlsProps) {
  if (!showControls && !showCounter) return null;

  const justify = showControls && showCounter ? "between" : showControls ? "end" : "start";
  const buttonVariant = tone === "overlay" ? "overlay" : "ghost";

  return (
    <Stack direction="row" align="center" justify={justify} gap="md">
      {showCounter ? (
        <span aria-live="polite" aria-atomic="true">
          <Text as="span" size="sm" tone={tone === "overlay" ? "inverted" : "muted"}>
            {`${current} / ${total}`}
          </Text>
        </span>
      ) : null}
      {showControls ? (
        <Stack direction="row" gap="xs" align="center">
          <Button
            type="button"
            variant={buttonVariant}
            size="icon"
            aria-label={`Anterior — ${label}`}
            disabled={!canPrev}
            onClick={onPrev}
          >
            {prevIcon}
          </Button>
          <Button
            type="button"
            variant={buttonVariant}
            size="icon"
            aria-label={`Próximo — ${label}`}
            disabled={!canNext}
            onClick={onNext}
          >
            {nextIcon}
          </Button>
        </Stack>
      ) : null}
    </Stack>
  );
}
