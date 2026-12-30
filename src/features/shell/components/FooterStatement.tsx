import { Heading } from "@/components/ui/primitives/Heading";
import { Stack } from "@/components/ui/primitives/Stack";
import { Text } from "@/components/ui/primitives/Text";
import { footerStatement } from "@/features/shell/data/footer";

export function FooterStatement() {
  return (
    <Stack gap="sm">
      <Heading level={2} tone="inverted">
        {footerStatement.title}
      </Heading>
      <Text size="lg" tone="invertedMuted">
        {footerStatement.tagline}
      </Text>
    </Stack>
  );
}
