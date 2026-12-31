import type { ReactNode } from "react";
import { parseCountValue } from "@/lib/count-value/count-value";
import { CountUp } from "@/components/ui/primitives/CountUp/CountUp";
import { Paper } from "@/components/ui/primitives/Paper/Paper";
import { Stack } from "@/components/ui/primitives/Stack";
import { Text } from "@/components/ui/primitives/Text";

type StatCardProps = {
  value: string;
  label: string;
  icon?: ReactNode;
  tone?: "light" | "dark";
};

export function StatCard({ value, label, icon, tone = "light" }: StatCardProps) {
  const isDark = tone === "dark";
  const parsed = parseCountValue(value);
  return (
    <Paper tone={isDark ? "dark" : "default"} padding="md" height="full">
      <Stack gap="sm" align="start">
        {icon ? (
          <Text as="span" size="xl" tone={isDark ? "clayLight" : "accent"} ariaHidden>
            {icon}
          </Text>
        ) : null}
        <Text as="p" size="display" font="display" tone={isDark ? "inverted" : "default"}>
          <CountUp value={parsed.value} prefix={parsed.prefix} suffix={parsed.suffix} />
        </Text>
        <Text
          as="span"
          size="xs"
          weight="bold"
          tone={isDark ? "invertedMuted" : "muted"}
          transform="uppercase"
          tracking="eyebrow"
        >
          {label}
        </Text>
      </Stack>
    </Paper>
  );
}
