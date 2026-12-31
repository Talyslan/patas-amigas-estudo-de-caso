import { ArrowDown, PawPrint, ShieldCheck } from "@phosphor-icons/react/dist/ssr";
import { Badge } from "@/components/ui/primitives/Badge/Badge";
import { Container } from "@/components/ui/primitives/Container/Container";
import { Heading } from "@/components/ui/primitives/Heading";
import { Link } from "@/components/ui/primitives/Link/Link";
import { MediaFrame } from "@/components/ui/primitives/MediaFrame/MediaFrame";
import { MotionReveal } from "@/components/ui/primitives/MotionReveal/MotionReveal";
import { Stack } from "@/components/ui/primitives/Stack";
import { Text } from "@/components/ui/primitives/Text";
import type { HomeHero } from "@/features/home/data/home/home";

type HeroProps = {
  hero: HomeHero;
};

export function Hero({ hero }: HeroProps) {
  return (
    <MediaFrame
      image={hero.image}
      layout="backdrop"
      minHeight="hero"
      rounded="none"
      overlay="strong"
      eager
      padding="none"
      align="center"
      underHeader
      topScrim
      hoverZoom
      sizes="100vw"
    >
      <Container>
        <MotionReveal immediate direction="left">
          <Stack gap="lg">
            <Stack direction="row" gap="sm" align="center" wrap>
              {hero.badges.map((badge) => (
                <Badge key={badge.id} variant="bare" tone="inverted">
                  <ShieldCheck size={16} weight="fill" aria-hidden="true" />
                  {badge.label}
                </Badge>
              ))}
            </Stack>
            <Heading level={1} tone="inverted">
              {hero.title}
            </Heading>
            <Text size="xl" tone="inverted">
              {hero.description}
            </Text>
            <Stack direction="responsive" gap="md" align="center" wrap>
              <Link href={hero.primaryCta.href} variant="primary" size="lg">
                <PawPrint size={20} weight="fill" aria-hidden="true" />
                {hero.primaryCta.label}
              </Link>
              <Link href={hero.secondaryCta.href} variant="outline" tone="dark" size="lg">
                {hero.secondaryCta.label}
                <ArrowDown size={16} aria-hidden="true" />
              </Link>
            </Stack>
          </Stack>
        </MotionReveal>
      </Container>
    </MediaFrame>
  );
}
