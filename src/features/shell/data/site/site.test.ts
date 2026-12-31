import { describe, expect, it } from "vitest";
import {
  notFoundCopy,
  notFoundImage,
  siteBrand,
  siteClosing,
  siteCopyright,
  siteName,
  siteTagline,
} from "@/features/shell/data/site/site";
import { publicFileExists, readWebpDimensions } from "@/test-utils/webp";

describe("site data", () => {
  it("exposes the brand, tagline and closing copy", () => {
    expect(siteBrand).toEqual({ href: "/", label: siteName });
    expect(siteTagline.trim().length).toBeGreaterThan(0);
    expect(siteClosing.prefix).toBe("Feito com");
    expect(siteClosing.suffix).toBe("para quem adota");
    expect(siteCopyright).toBe("© 2026 Patas Amigas");
  });

  it("exposes not-found copy with internal links and an existing image", () => {
    expect(notFoundCopy.title.trim().length).toBeGreaterThan(0);
    expect(notFoundCopy.description.trim().length).toBeGreaterThan(0);
    expect(notFoundCopy.primaryCta.href).toBe("/");
    expect(notFoundCopy.secondaryCta.href).toBe("/caes");
    expect(notFoundCopy.primaryCta.href.startsWith("/")).toBe(true);
    expect(notFoundCopy.secondaryCta.href.startsWith("/")).toBe(true);

    expect(publicFileExists(notFoundImage.src)).toBe(true);
    expect(readWebpDimensions(notFoundImage.src)).toEqual({
      width: notFoundImage.width,
      height: notFoundImage.height,
    });
    expect(notFoundImage.alt.trim().length).toBeGreaterThan(0);
  });
});
