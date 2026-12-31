import { SectionHeading } from "@/components/ui/components/SectionHeading";
import { Container } from "@/components/ui/primitives/Container/Container";
import { Link } from "@/components/ui/primitives/Link/Link";
import { MediaFrame } from "@/components/ui/primitives/MediaFrame/MediaFrame";
import { MotionReveal } from "@/components/ui/primitives/MotionReveal/MotionReveal";
import { Section } from "@/components/ui/primitives/Section/Section";
import { SplitLayout } from "@/components/ui/primitives/SplitLayout/SplitLayout";
import { Stack } from "@/components/ui/primitives/Stack";
import { Text } from "@/components/ui/primitives/Text";
import type { NgoContent } from "@/features/ong/data/ngo/ngo";
import type { LocalImage } from "@/types/media";
import type { NavLink } from "@/types/navigation";

type NgoImages = Record<"hero" | "story" | "community", LocalImage>;

type AboutTeaserProps = {
  content: NgoContent;
  images: NgoImages;
  cta: NavLink;
};

export function AboutTeaser({ content, images, cta }: AboutTeaserProps) {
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
                image={images.story}
                ratio="portrait"
                hoverZoom
                sizes="(min-width: 768px) 45vw, 100vw"
              />
              <MediaFrame
                image={images.community}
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
                eyebrow={content.eyebrow}
                title={content.title}
                description={content.description}
                tone="inverted"
              />
              {content.paragraphs.map((paragraph) => (
                <Text key={paragraph} size="lg" tone="invertedMuted">
                  {paragraph}
                </Text>
              ))}
              <Link href={cta.href} variant="outline" tone="dark" size="lg">
                {cta.label}
              </Link>
            </Stack>
          </MotionReveal>
        </SplitLayout>
      </Container>
    </Section>
  );
}
