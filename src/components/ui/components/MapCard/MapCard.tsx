import type { ReactNode } from "react";
import { MapCanvas } from "@/components/ui/primitives/MapCanvas/MapCanvas";
import { Paper } from "@/components/ui/primitives/Paper/Paper";
import { SplitLayout } from "@/components/ui/primitives/SplitLayout/SplitLayout";
import { Stack } from "@/components/ui/primitives/Stack";
import { Text } from "@/components/ui/primitives/Text";

type MapCardProps = {
  address: string;
  hours: string;
  action?: ReactNode;
};

export function MapCard({ address, hours, action }: MapCardProps) {
  return (
    <Paper tone="default" padding="sm">
      <SplitLayout mediaSide="left" ratio="even" align="center" media={<MapCanvas />}>
        <Stack gap="sm">
          <Text size="md" weight="semibold" tone="default">
            {address}
          </Text>
          <Text size="sm" tone="muted">
            {hours}
          </Text>
          {action ? (
            <Stack direction="row" gap="sm" align="center" wrap>
              {action}
            </Stack>
          ) : null}
        </Stack>
      </SplitLayout>
    </Paper>
  );
}
