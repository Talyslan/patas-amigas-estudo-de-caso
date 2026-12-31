import { Link } from "@/components/ui/primitives/Link/Link";
import { Nav } from "@/components/ui/primitives/Nav";
import { Stack } from "@/components/ui/primitives/Stack";
import { Text } from "@/components/ui/primitives/Text";

export type DogFilterOption<T extends string> = {
  value: T;
  label: string;
};

type DogFilterChipGroupProps<T extends string> = {
  label: string;
  allLabel?: string;
  options: DogFilterOption<T>[];
  activeValue?: T;
  hrefFor: (value: T | undefined) => string;
  ariaLabel?: string;
};

export function DogFilterChipGroup<T extends string>({
  label,
  allLabel,
  options,
  activeValue,
  hrefFor,
  ariaLabel,
}: DogFilterChipGroupProps<T>) {
  return (
    <Nav ariaLabel={ariaLabel ?? `Filtrar por ${label}`}>
      <Stack gap="sm">
        <Text
          as="span"
          size="xs"
          weight="bold"
          tone="muted"
          transform="uppercase"
          tracking="eyebrow"
        >
          {label}
        </Text>
        <Stack direction="row" gap="sm" align="center" wrap>
          {allLabel ? (
            <Link
              href={hrefFor(undefined)}
              variant="chip"
              size="sm"
              active={activeValue === undefined}
              activeToken="true"
            >
              {allLabel}
            </Link>
          ) : null}
          {options.map((option) => (
            <Link
              key={option.value}
              href={hrefFor(activeValue === option.value ? undefined : option.value)}
              variant="chip"
              size="sm"
              active={activeValue === option.value}
              activeToken="true"
            >
              {option.label}
            </Link>
          ))}
        </Stack>
      </Stack>
    </Nav>
  );
}
