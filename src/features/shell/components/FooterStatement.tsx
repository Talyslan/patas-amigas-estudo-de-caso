import { Heading } from "@/components/ui/primitives/Heading";
import { Stack } from "@/components/ui/primitives/Stack";
import { Text } from "@/components/ui/primitives/Text";
import type { FooterStatement as FooterStatementData } from "@/features/shell/data/footer/footer";

type FooterStatementProps = {
  statement: FooterStatementData;
};

export function FooterStatement({ statement }: FooterStatementProps) {
  return (
    <Stack gap="sm">
      <Heading level={2} tone="inverted">
        {statement.title}
      </Heading>
      <Text size="lg" tone="invertedMuted">
        {statement.tagline}
      </Text>
    </Stack>
  );
}
