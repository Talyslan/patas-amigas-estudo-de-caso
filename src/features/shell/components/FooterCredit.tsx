import { Anchor } from "@/components/ui/primitives/Anchor";
import { Stack } from "@/components/ui/primitives/Stack";
import { Text } from "@/components/ui/primitives/Text";

export function FooterCredit() {
  return (
    <Stack direction="row" align="center" gap="xs" wrap>
      <Text as="span" size="xs" tone="invertedMuted">
        Criado por
      </Text>
      <Anchor
        href="https://www.talyslan.com.br"
        external
        variant="link"
        tone="dark"
        size="xs"
        ariaLabel="Talyslan Canabarro (abre em nova aba)"
      >
        Talyslan Canabarro
      </Anchor>
    </Stack>
  );
}
