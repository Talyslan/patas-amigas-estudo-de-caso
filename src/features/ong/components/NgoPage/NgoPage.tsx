import { SectionHeading } from "@/components/ui/components/SectionHeading";
import { Container } from "@/components/ui/primitives/Container/Container";
import { Heading } from "@/components/ui/primitives/Heading";
import { Link } from "@/components/ui/primitives/Link/Link";
import { MediaFrame } from "@/components/ui/primitives/MediaFrame/MediaFrame";
import { MotionReveal } from "@/components/ui/primitives/MotionReveal/MotionReveal";
import { Section } from "@/components/ui/primitives/Section/Section";
import { SplitLayout } from "@/components/ui/primitives/SplitLayout/SplitLayout";
import { Stack } from "@/components/ui/primitives/Stack";
import { Text } from "@/components/ui/primitives/Text";
import { NgoCommitments } from "@/features/ong/components/NgoCommitments";
import { NgoHero } from "@/features/ong/components/NgoHero";
import { StatsGrid } from "@/features/ong/components/StatsGrid";
import {
  ngoCommitments,
  ngoCommunityCta,
  ngoContent,
  ngoHero,
  ngoImages,
  ngoStats,
  ngoStatsHeading,
  ngoStoryHeading,
} from "@/features/ong/data/ngo/ngo";

export function NgoPage() {
  return (
    <Stack gap="none">
      <NgoHero hero={ngoHero} content={ngoContent} />
      <Section tone="plain" spacing="large" bottomCurve={{ tone: "ink", shape: "wave" }}>
        <Container>
          <Stack gap="xl">
            <SplitLayout
              mediaSide="left"
              ratio="wide"
              align="center"
              media={
                <MediaFrame
                  image={ngoImages.story}
                  ratio="portrait"
                  hoverZoom
                  sizes="(min-width: 768px) 45vw, 100vw"
                />
              }
            >
              <MotionReveal direction="right">
                <Stack gap="lg">
                  <Heading level={2}>{ngoStoryHeading}</Heading>
                  {ngoContent.paragraphs.map((paragraph) => (
                    <Text key={paragraph} size="lg" tone="muted">
                      {paragraph}
                    </Text>
                  ))}
                </Stack>
              </MotionReveal>
            </SplitLayout>
            <MotionReveal>
              <SectionHeading
                eyebrow={ngoStatsHeading.eyebrow}
                title={ngoStatsHeading.title}
                description={ngoStatsHeading.description}
                align="center"
              />
            </MotionReveal>
            <StatsGrid stats={ngoStats} />
            <NgoCommitments commitments={ngoCommitments} />
          </Stack>
        </Container>
      </Section>
      <Section tone="dark" spacing="large">
        <Container>
          <SplitLayout
            mediaSide="right"
            ratio="wide"
            align="center"
            media={
              <MediaFrame
                image={ngoImages.community}
                ratio="landscape"
                hoverZoom
                sizes="(min-width: 768px) 45vw, 100vw"
              />
            }
          >
            <MotionReveal direction="left">
              <Stack gap="lg">
                <Heading level={2} tone="inverted">
                  {ngoCommunityCta.title}
                </Heading>
                <Stack direction="responsive" gap="md" align="center" wrap>
                  <Link href={ngoCommunityCta.primaryCta.href} variant="primary" size="lg">
                    {ngoCommunityCta.primaryCta.label}
                  </Link>
                  <Link
                    href={ngoCommunityCta.secondaryCta.href}
                    variant="outline"
                    tone="dark"
                    size="lg"
                  >
                    {ngoCommunityCta.secondaryCta.label}
                  </Link>
                </Stack>
              </Stack>
            </MotionReveal>
          </SplitLayout>
        </Container>
      </Section>
    </Stack>
  );
}
