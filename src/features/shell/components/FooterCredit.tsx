import { Anchor } from "@/components/ui/primitives/Anchor";
import { Stack } from "@/components/ui/primitives/Stack";
import { Text } from "@/components/ui/primitives/Text";
import { footerCredit } from "@/features/shell/data/footer";

export function FooterCredit() {
  return (
    <Stack direction="row" gap="sm" align="center" wrap>
      <Text as="span" size="xs" tone="invertedMuted">
        {footerCredit.prefix}
      </Text>
      <Anchor
        href={footerCredit.href}
        variant="link"
        tone="dark"
        size="xs"
        external
        ariaLabel={footerCredit.ariaLabel}
      >
        <Text as="span" size="xs" tone="inverted">
          {footerCredit.name}
        </Text>
      </Anchor>
    </Stack>
  );
}
