import { SectionHeading } from "@/components/ui/components/SectionHeading";
import { Container } from "@/components/ui/primitives/Container";
import { Link } from "@/components/ui/primitives/Link";
import { MediaFrame } from "@/components/ui/primitives/MediaFrame";
import { MotionReveal } from "@/components/ui/primitives/MotionReveal";
import { Section } from "@/components/ui/primitives/Section";
import { SplitLayout } from "@/components/ui/primitives/SplitLayout";
import { Stack } from "@/components/ui/primitives/Stack";
import { Text } from "@/components/ui/primitives/Text";
import { homeTeasers } from "@/features/home/data/home";
import { ngoContent, ngoImages } from "@/features/ong/data/ngo";

export function AboutTeaser() {
  return (
    <Section id="ong" tone="dark" bottomCurve={{ tone: "cream", shape: "arch" }}>
      <Container>
        <SplitLayout
          mediaSide="left"
          ratio="wide"
          align="center"
          media={
            <Stack gap="md">
              <MediaFrame
                image={ngoImages.story}
                ratio="portrait"
                hoverZoom
                sizes="(min-width: 768px) 45vw, 100vw"
              />
              <MediaFrame
                image={ngoImages.community}
                ratio="landscape"
                hoverZoom
                sizes="(min-width: 768px) 45vw, 100vw"
              />
            </Stack>
          }
        >
          <MotionReveal direction="right">
            <Stack gap="lg">
              <SectionHeading
                eyebrow={ngoContent.eyebrow}
                title={ngoContent.title}
                description={ngoContent.description}
                tone="inverted"
              />
              {ngoContent.paragraphs.map((paragraph) => (
                <Text key={paragraph} size="lg" tone="invertedMuted">
                  {paragraph}
                </Text>
              ))}
              <Link href={homeTeasers.ngo.href} variant="outline" tone="dark" size="lg">
                {homeTeasers.ngo.label}
              </Link>
            </Stack>
          </MotionReveal>
        </SplitLayout>
      </Container>
    </Section>
  );
}
