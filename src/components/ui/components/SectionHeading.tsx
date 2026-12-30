import { Heading } from "@/components/ui/primitives/Heading";
import { Stack } from "@/components/ui/primitives/Stack";
import { Text } from "@/components/ui/primitives/Text";

type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  tone?: "default" | "inverted";
  size?: "default" | "display";
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  tone = "default",
  size = "default",
}: SectionHeadingProps) {
  const isInverted = tone === "inverted";
  return (
    <Stack gap="sm" align={align === "center" ? "center" : "start"}>
      {eyebrow ? (
        <Text
          as="span"
          size="sm"
          weight="bold"
          tone={isInverted ? "clayLight" : "accent"}
          align={align}
          transform="uppercase"
          tracking="eyebrow"
        >
          {eyebrow}
        </Text>
      ) : null}
      <Heading level={2} size={size} tone={isInverted ? "inverted" : "default"} align={align}>
        {title}
      </Heading>
      {description ? (
        <Text size="lg" tone={isInverted ? "invertedMuted" : "muted"} align={align}>
          {description}
        </Text>
      ) : null}
    </Stack>
  );
}
