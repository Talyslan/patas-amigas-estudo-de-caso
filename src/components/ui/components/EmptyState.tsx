import type { ReactNode } from "react";
import { Heading } from "@/components/ui/primitives/Heading";
import { Stack } from "@/components/ui/primitives/Stack";
import { Text } from "@/components/ui/primitives/Text";

type EmptyStateProps = {
  title: string;
  description: string;
  action?: ReactNode;
};

export function EmptyState({ title, description, action }: EmptyStateProps) {
  return (
    <Stack gap="lg" align="center">
      <Stack gap="sm" align="center">
        <Heading level={3} tone="default" align="center">
          {title}
        </Heading>
        <Text tone="muted" align="center">
          {description}
        </Text>
      </Stack>
      {action}
    </Stack>
  );
}
