import { Heading } from "@/components/ui/primitives/Heading";
import { Stack } from "@/components/ui/primitives/Stack";
import { Text } from "@/components/ui/primitives/Text";

export function FooterStatement() {
  return (
    <Stack gap="xs">
      <Heading level={2} tone="inverted">
        Cada adoção transforma duas vidas.
      </Heading>
      <Text as="p" size="sm" tone="invertedMuted">
        Patas Amigas — todo cão merece um lar cheio de amor.
      </Text>
    </Stack>
  );
}
