import { Badge } from "@/components/ui/primitives/Badge/Badge";
import { Stack } from "@/components/ui/primitives/Stack";
import { getDogFacts } from "@/lib/dog-format/dog-format";
import type { Dog } from "@/types/dog";

type DogFactsProps = {
  dog: Dog;
};

export function DogFacts({ dog }: DogFactsProps) {
  return (
    <Stack direction="row" gap="xs" wrap>
      {getDogFacts(dog).map((fact) => (
        <Badge key={fact.key} tone={fact.tone}>
          {fact.label}
        </Badge>
      ))}
    </Stack>
  );
}
