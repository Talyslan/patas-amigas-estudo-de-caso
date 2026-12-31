import { describe, expect, it } from "vitest";
import { footerNavGroup, headerCta, primaryNav } from "@/features/shell/data/navigation/navigation";

describe("navigation data", () => {
  it("lists the primary routes with unique labels and hrefs", () => {
    expect(primaryNav.map((link) => [link.label, link.href])).toEqual([
      ["Início", "/"],
      ["Cães", "/caes"],
      ["A ONG", "/ong"],
      ["Como adotar", "/adocao"],
    ]);

    primaryNav.forEach((link) => {
      expect(link.href.startsWith("/")).toBe(true);
      expect(link.href).not.toContain("#");
      expect(link.label.trim().length).toBeGreaterThan(0);
    });

    expect(new Set(primaryNav.map((link) => link.href)).size).toBe(primaryNav.length);
    expect(new Set(primaryNav.map((link) => link.label)).size).toBe(primaryNav.length);
  });

  it("reuses the primary navigation in the Explorar footer group", () => {
    expect(footerNavGroup).toEqual({ title: "Explorar", links: primaryNav });
  });

  it("points the header CTA to the dog listing", () => {
    expect(headerCta).toEqual({ href: "/caes", label: "Adotar agora" });
    expect(headerCta.href.startsWith("/")).toBe(true);
  });
});
