import { Anchor } from "@/components/ui/primitives/Anchor";
import { Stack } from "@/components/ui/primitives/Stack";
import { Text } from "@/components/ui/primitives/Text";
import type { FooterCredit as FooterCreditData } from "@/features/shell/data/footer/footer";

type FooterCreditProps = {
  credit: FooterCreditData;
};

export function FooterCredit({ credit }: FooterCreditProps) {
  return (
    <Stack direction="row" gap="sm" align="center" wrap>
      <Text as="span" size="xs" tone="invertedMuted">
        {credit.prefix}
      </Text>
      <Anchor
        href={credit.href}
        variant="link"
        tone="dark"
        size="xs"
        external
        ariaLabel={credit.ariaLabel}
      >
        <Text as="span" size="xs" tone="inverted">
          {credit.name}
        </Text>
      </Anchor>
    </Stack>
  );
}
