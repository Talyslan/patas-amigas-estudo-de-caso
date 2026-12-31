import { describe, expect, it } from "vitest";
import { dogListingCopy } from "@/features/dogs/data/dogs/dogs";
import {
  homeCta,
  homeGallery,
  homeHero,
  homeStatement,
  homeTeasers,
} from "@/features/home/data/home/home";
import { publicFileExists, readWebpDimensions } from "@/test-utils/webp";

const assertInternalLink = (href: string) => {
  expect(href.startsWith("/")).toBe(true);
  expect(href).not.toContain("#");
};

describe("home data", () => {
  it("exposes a single bare responsible adoption badge and internal hero CTAs", () => {
    expect(homeHero.badges).toHaveLength(1);
    expect(homeHero.badges[0]).toEqual({
      id: "responsible-adoption",
      label: "Adoção responsável",
    });
    expect(homeHero.badges.some((badge) => /ONG Patas Amigas/i.test(badge.label))).toBe(false);
    expect(homeHero.title.trim().length).toBeGreaterThan(0);
    expect(homeHero.description.trim().length).toBeGreaterThan(0);

    expect(homeHero.primaryCta).toEqual({ href: "/caes", label: "Ver cães para adoção" });
    expect(homeHero.secondaryCta).toEqual({ href: "/ong", label: "Conhecer a ONG" });
    assertInternalLink(homeHero.primaryCta.href);
    assertInternalLink(homeHero.secondaryCta.href);
  });

  it("reuses listing copy in the gallery section with an internal CTA", () => {
    expect(homeGallery.id).toBe("caes");
    expect(homeGallery.eyebrow).toBe(dogListingCopy.eyebrow);
    expect(homeGallery.title).toBe(dogListingCopy.title);
    expect(homeGallery.description).toBe(dogListingCopy.description);
    expect(homeGallery.cta).toEqual({ href: "/caes", label: "Ver todos os cães" });
    assertInternalLink(homeGallery.cta.href);
  });

  it("exposes a WhatsApp primary CTA and internal secondary CTA", () => {
    expect(homeCta.title.trim().length).toBeGreaterThan(0);
    expect(homeCta.description.trim().length).toBeGreaterThan(0);
    expect(homeCta.primaryCta).toEqual({ label: "Quero adotar um cão", kind: "whatsapp" });
    expect("href" in homeCta.primaryCta).toBe(false);
    expect(homeCta.secondaryCta).toEqual({ href: "/adocao", label: "Como adotar" });
    assertInternalLink(homeCta.secondaryCta.href);
  });

  it("exposes the display statement and teaser links", () => {
    expect(homeStatement).toBe("Cada adoção transforma duas vidas.");

    Object.values(homeTeasers).forEach((link) => {
      assertInternalLink(link.href);
      expect(link.label.trim().length).toBeGreaterThan(0);
    });
    expect(homeTeasers.dogs.href).toBe("/caes");
    expect(homeTeasers.ngo.href).toBe("/ong");
    expect(homeTeasers.adoption.href).toBe("/adocao");
  });

  it("points every editorial image to an existing file with matching dimensions", () => {
    const images = [homeHero.image, homeCta.image];

    images.forEach((image) => {
      expect(image.src.startsWith("/images/editorial/")).toBe(true);
      expect(publicFileExists(image.src)).toBe(true);
      expect(readWebpDimensions(image.src)).toEqual({
        width: image.width,
        height: image.height,
      });
      expect(image.alt.trim().length).toBeGreaterThan(0);
    });

    expect([homeHero.image.width, homeHero.image.height]).toEqual([2000, 1400]);
    expect([homeCta.image.width, homeCta.image.height]).toEqual([1800, 1000]);
  });
});
