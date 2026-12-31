import type { ReactNode } from "react";
import type { Dog } from "@/types/dog";
import { getDogCardFacts } from "@/lib/dog-format/dog-format";
import { Badge } from "@/components/ui/primitives/Badge/Badge";
import { Heading } from "@/components/ui/primitives/Heading";
import { Link } from "@/components/ui/primitives/Link/Link";
import { Stack } from "@/components/ui/primitives/Stack";
import { Text } from "@/components/ui/primitives/Text";

type DogCardDetailsProps = {
  dog: Dog;
  href: string;
  adoptAction?: ReactNode;
  linkIcon?: ReactNode;
  compact?: boolean;
};

export function DogCardDetails({
  dog,
  href,
  adoptAction,
  linkIcon,
  compact = false,
}: DogCardDetailsProps) {
  const facts = getDogCardFacts(dog);
  return (
    <Stack gap="sm" grow justify="between">
      <Stack gap="sm">
        <Stack gap="xs">
          <Heading level={3} tone="default">
            {dog.name}
          </Heading>
          <Text size="sm" tone="muted">
            {dog.breed}
          </Text>
        </Stack>
        <Stack direction="row" gap="xs" wrap>
          {facts.map((fact) => (
            <Badge key={fact.key} tone={fact.tone}>
              {fact.label}
            </Badge>
          ))}
        </Stack>
        {!compact ? (
          <Text size="sm" tone="default">
            {dog.description}
          </Text>
        ) : null}
      </Stack>
      <Stack direction="row" gap="xs" align="start" wrap>
        <Link
          href={href}
          variant="outline"
          size={compact ? "xs" : "sm"}
          ariaLabel={`Conhecer ${dog.name}`}
        >
          {linkIcon}
          Conhecer
        </Link>
        {!compact ? adoptAction : null}
      </Stack>
    </Stack>
  );
}
