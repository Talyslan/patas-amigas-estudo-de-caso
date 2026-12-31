import type { ReactNode } from "react";
import { Heading } from "@/components/ui/primitives/Heading";
import { Paper } from "@/components/ui/primitives/Paper/Paper";
import { Stack } from "@/components/ui/primitives/Stack";
import { Text } from "@/components/ui/primitives/Text";

type AdoptionStepCardProps = {
  step: number;
  title: string;
  description: string;
  icon?: ReactNode;
};

export function AdoptionStepCard({ step, title, description, icon }: AdoptionStepCardProps) {
  const stepLabel = String(step).padStart(2, "0");
  return (
    <Paper tone="default" padding="md" height="full">
      <Stack gap="md" height="full">
        <Stack direction="row" justify="between" align="center">
          <Text as="span" size="3xl" font="display" tone="accent">
            {stepLabel}
          </Text>
          {icon ? (
            <Text as="span" size="xl" tone="accent" ariaHidden>
              {icon}
            </Text>
          ) : null}
        </Stack>
        <Heading level={3} tone="default">
          {title}
        </Heading>
        <Stack grow>
          <Text size="sm" tone="muted">
            {description}
          </Text>
        </Stack>
      </Stack>
    </Paper>
  );
}
