import { describe, expect, it } from "vitest";
import {
  dogDetailCopy,
  dogListingBanner,
  dogListingCopy,
  dogSlugs,
  dogs,
  getDogBySlug,
} from "@/features/dogs/data/dogs/dogs";
import { dogPhotoPool, dogPhotoSet } from "@/features/dogs/data/dog-photo-pool";
import { publicFileExists, readWebpDimensions } from "@/test-utils/webp";

const countBy = <T extends string>(values: T[]) =>
  values.reduce<Record<string, number>>((counts, value) => {
    counts[value] = (counts[value] ?? 0) + 1;
    return counts;
  }, {});

describe("dogs data", () => {
  it("lists twelve dogs with unique ids and slug list", () => {
    expect(dogs).toHaveLength(12);
    expect(new Set(dogs.map((dog) => dog.id)).size).toBe(12);
    expect(new Set(dogs.map((dog) => dog.slug)).size).toBe(12);
    expect(dogSlugs).toEqual(dogs.map((dog) => dog.slug));
  });

  it("keeps the original six dogs and appends the six new ones", () => {
    expect(dogs.map((dog) => dog.slug)).toEqual([
      "bolinha",
      "luna",
      "tofu",
      "mel",
      "rex",
      "nina",
      "bento",
      "cacau",
      "duque",
      "frida",
      "pipoca",
      "trovao",
    ]);

    expect(dogs.slice(0, 6).map((dog) => dog.id)).toEqual(["1", "2", "3", "4", "5", "6"]);
    expect(dogs.slice(6).map((dog) => dog.id)).toEqual(["7", "8", "9", "10", "11", "12"]);
  });

  it("uses lowercase url-safe slugs and non-empty copy fields", () => {
    dogs.forEach((dog) => {
      expect(dog.slug).toMatch(/^[a-z0-9-]+$/);
      expect(dog.name.trim().length).toBeGreaterThan(0);
      expect(dog.breed.trim().length).toBeGreaterThan(0);
      expect(dog.description.trim().length).toBeGreaterThan(0);
      expect(dog.traits.length).toBeGreaterThan(0);
      expect(dog.ageYears).toBeGreaterThan(0);
    });
  });

  it("exposes four local webp photos per dog with matching dimensions and unique non-empty alts", () => {
    dogs.forEach((dog) => {
      expect(dog.photos).toHaveLength(4);
      dog.photos.forEach((photo) => {
        expect(photo.src.startsWith("/images/dogs/")).toBe(true);
        expect(publicFileExists(photo.src)).toBe(true);
        expect(readWebpDimensions(photo.src)).toEqual({
          width: photo.width,
          height: photo.height,
        });
        expect(photo.alt.trim().length).toBeGreaterThan(0);
        expect(photo.alt).not.toMatch(/\.webp/i);
      });
      expect(new Set(dog.photos.map((photo) => photo.alt)).size).toBe(4);
    });
  });

  it("assigns deterministic photo sets starting with the first photo", () => {
    dogs.forEach((dog, index) => {
      const expected = dogPhotoSet(index);
      expect(dog.photos).toEqual(expected);
      expect(dog.photos[0]).toEqual(expected[0]);
    });
  });

  it("exposes six local webp pool photos with matching dimensions", () => {
    expect(dogPhotoPool).toHaveLength(6);
    dogPhotoPool.forEach((photo) => {
      expect(photo.src.startsWith("/images/dogs/")).toBe(true);
      expect(publicFileExists(photo.src)).toBe(true);
      expect(readWebpDimensions(photo.src)).toEqual({
        width: photo.width,
        height: photo.height,
      });
      expect(photo.alt.trim().length).toBeGreaterThan(0);
    });
    expect(new Set(dogPhotoPool.map((photo) => photo.alt)).size).toBe(6);
  });

  it("keeps the expected size distribution", () => {
    expect(countBy(dogs.map((dog) => dog.size))).toEqual({
      Pequeno: 4,
      Médio: 4,
      Grande: 4,
    });
  });

  it("keeps the expected gender distribution", () => {
    expect(countBy(dogs.map((dog) => dog.gender))).toEqual({
      Macho: 6,
      Fêmea: 6,
    });
  });

  it("keeps the expected energy distribution", () => {
    expect(countBy(dogs.map((dog) => dog.energy))).toEqual({
      Alta: 5,
      Média: 4,
      Baixa: 3,
    });
  });

  it("keeps the expected size for the original six dogs", () => {
    const sizes = Object.fromEntries(dogs.map((dog) => [dog.slug, dog.size]));

    expect(sizes).toMatchObject({
      tofu: "Pequeno",
      nina: "Pequeno",
      bolinha: "Médio",
      luna: "Médio",
      mel: "Grande",
      rex: "Grande",
    });
  });

  it("finds dogs by slug and returns undefined for unknown slugs", () => {
    expect(getDogBySlug("bolinha")?.name).toBe("Bolinha");
    expect(getDogBySlug("trovao")?.name).toBe("Trovão");
    expect(getDogBySlug("nina")?.size).toBe("Pequeno");
    expect(getDogBySlug("nao-existe")).toBeUndefined();
  });

  it("exposes non-empty listing copy and banner image", () => {
    expect(dogListingCopy.eyebrow.trim().length).toBeGreaterThan(0);
    expect(dogListingCopy.title).toBe("Conheça nossos cães");
    expect(dogListingCopy.description.trim().length).toBeGreaterThan(0);
    expect(dogListingCopy.resultsHeading).toBe("Cães disponíveis para adoção");
    expect(dogListingBanner.title).toBe(dogListingCopy.title);
    expect(dogListingBanner.eyebrow).toBe(dogListingCopy.eyebrow);
    expect(dogListingBanner.description).toBe(dogListingCopy.description);
    expect(dogListingBanner.image.src).toBe("/images/editorial/community.webp");
    expect(publicFileExists(dogListingBanner.image.src)).toBe(true);
    expect(readWebpDimensions(dogListingBanner.image.src)).toEqual({
      width: dogListingBanner.image.width,
      height: dogListingBanner.image.height,
    });
    expect([dogListingBanner.image.width, dogListingBanner.image.height]).toEqual([1200, 900]);
  });

  it("exposes detail copy with internal links", () => {
    expect(dogDetailCopy.backLink.href).toBe("/caes");
    expect(dogDetailCopy.backLink.label.trim().length).toBeGreaterThan(0);
    expect(dogDetailCopy.adoptCtaLabel.trim().length).toBeGreaterThan(0);
    expect(dogDetailCopy.secondaryCta.href).toBe("/adocao");
    expect(dogDetailCopy.secondaryCta.label.trim().length).toBeGreaterThan(0);
    expect(dogDetailCopy.relatedTitle.trim().length).toBeGreaterThan(0);
  });
});
