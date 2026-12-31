import { describe, expect, it } from "vitest";
import {
  adoptionFinalCta,
  adoptionGuidance,
  adoptionHero,
  adoptionIntro,
  adoptionSteps,
  adoptionStepsHeading,
} from "@/features/adoption/data/adoption/adoption";
import { publicFileExists, readWebpDimensions } from "@/test-utils/webp";

describe("adoption data", () => {
  it("exposes non-empty intro copy", () => {
    expect(adoptionIntro.eyebrow.trim().length).toBeGreaterThan(0);
    expect(adoptionIntro.title.trim().length).toBeGreaterThan(0);
    expect(adoptionIntro.description.trim().length).toBeGreaterThan(0);
  });

  it("lists three ordered steps with copy and icon keys", () => {
    expect(adoptionSteps).toHaveLength(3);
    expect(adoptionSteps.map((step) => step.step)).toEqual([1, 2, 3]);

    adoptionSteps.forEach((step) => {
      expect(step.title.trim().length).toBeGreaterThan(0);
      expect(step.description.trim().length).toBeGreaterThan(0);
      expect(step.iconKey.trim().length).toBeGreaterThan(0);
    });
  });

  it("exposes page section copy and internal CTAs", () => {
    expect(adoptionStepsHeading.eyebrow.trim().length).toBeGreaterThan(0);
    expect(adoptionStepsHeading.title.trim().length).toBeGreaterThan(0);
    expect(adoptionGuidance.title.trim().length).toBeGreaterThan(0);
    expect(adoptionGuidance.cta.href).toBe("/ong");
    expect(adoptionFinalCta.title.trim().length).toBeGreaterThan(0);
    expect(adoptionFinalCta.cta.href).toBe("/caes");
    expect(adoptionFinalCta.cta.href.startsWith("/")).toBe(true);
  });

  it("points the hero image to an existing 1800x1200 file", () => {
    expect(adoptionHero.src).toBe("/images/editorial/hero-adoption.webp");
    expect(publicFileExists(adoptionHero.src)).toBe(true);
    expect(readWebpDimensions(adoptionHero.src)).toEqual({
      width: adoptionHero.width,
      height: adoptionHero.height,
    });
    expect([adoptionHero.width, adoptionHero.height]).toEqual([1800, 1200]);
    expect(adoptionHero.alt.trim().length).toBeGreaterThan(0);
  });
});
