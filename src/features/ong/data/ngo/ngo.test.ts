import { describe, expect, it } from "vitest";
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
import { publicFileExists, readWebpDimensions } from "@/test-utils/webp";

describe("ngo data", () => {
  it("exposes non-empty intro copy", () => {
    expect(ngoContent.title.trim().length).toBeGreaterThan(0);
    expect(ngoContent.description.trim().length).toBeGreaterThan(0);
    expect(ngoContent.paragraphs.length).toBeGreaterThan(0);
    ngoContent.paragraphs.forEach((paragraph) => {
      expect(paragraph.trim().length).toBeGreaterThan(0);
    });
  });

  it("lists four unique stats with values, labels and icon keys", () => {
    expect(ngoStats).toHaveLength(4);
    expect(ngoStats.map((stat) => stat.value)).toEqual(["+45", "+320", "12", "80+"]);

    ngoStats.forEach((stat) => {
      expect(stat.id.trim().length).toBeGreaterThan(0);
      expect(stat.value.trim().length).toBeGreaterThan(0);
      expect(stat.label.trim().length).toBeGreaterThan(0);
      expect(stat.iconKey.trim().length).toBeGreaterThan(0);
    });

    expect(new Set(ngoStats.map((stat) => stat.id)).size).toBe(4);
  });

  it("lists commitments with non-empty copy", () => {
    expect(ngoCommitments).toHaveLength(2);
    expect(ngoCommitments.map((item) => item.title)).toEqual([
      "Adoção responsável",
      "Cuidado contínuo",
    ]);

    ngoCommitments.forEach((item) => {
      expect(item.description.trim().length).toBeGreaterThan(0);
      expect(item.iconKey.trim().length).toBeGreaterThan(0);
    });
  });

  it("exposes page section copy and internal community links", () => {
    expect(ngoStoryHeading.trim().length).toBeGreaterThan(0);
    expect(ngoStatsHeading.eyebrow.trim().length).toBeGreaterThan(0);
    expect(ngoStatsHeading.title.trim().length).toBeGreaterThan(0);
    expect(ngoStatsHeading.description.trim().length).toBeGreaterThan(0);
    expect(ngoCommunityCta.title.trim().length).toBeGreaterThan(0);
    expect(ngoCommunityCta.primaryCta.href).toBe("/adocao");
    expect(ngoCommunityCta.secondaryCta.href).toBe("/caes");
    expect(ngoCommunityCta.primaryCta.href.startsWith("/")).toBe(true);
    expect(ngoCommunityCta.secondaryCta.href.startsWith("/")).toBe(true);
  });

  it("points every editorial image to an existing file with matching dimensions", () => {
    const images = [ngoImages.hero, ngoImages.story, ngoImages.community];
    expect(ngoHero).toBe(ngoImages.hero);

    images.forEach((image) => {
      expect(image.src.startsWith("/images/editorial/")).toBe(true);
      expect(publicFileExists(image.src)).toBe(true);
      expect(readWebpDimensions(image.src)).toEqual({
        width: image.width,
        height: image.height,
      });
      expect(image.alt.trim().length).toBeGreaterThan(0);
    });

    expect(images.map((image) => [image.width, image.height])).toEqual([
      [1800, 1200],
      [1200, 1500],
      [1200, 900],
    ]);
  });
});
