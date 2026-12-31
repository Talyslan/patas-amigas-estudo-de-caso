import { describe, expect, it } from "vitest";
import * as footerData from "@/features/shell/data/footer/footer";
import {
  footerCommitment,
  footerCredit,
  footerSectionHeadings,
  footerSocials,
  footerStatement,
  footerStudyNotice,
} from "@/features/shell/data/footer/footer";
import { siteTagline } from "@/features/shell/data/site/site";

describe("footer data", () => {
  it("lists three unique https social profiles with the expected hosts", () => {
    expect(footerSocials).toHaveLength(3);
    expect(footerSocials.map((social) => social.label)).toEqual([
      "Instagram",
      "Facebook",
      "YouTube",
    ]);

    const expectedHosts = ["www.instagram.com", "www.facebook.com", "www.youtube.com"];
    const hosts = footerSocials.map((social) => {
      expect(social.href.startsWith("https://")).toBe(true);
      expect(social.handle.trim().length).toBeGreaterThan(0);
      return new URL(social.href).host;
    });

    expect(hosts).toEqual(expectedHosts);
    expect(new Set(footerSocials.map((social) => social.href)).size).toBe(3);
    expect(new Set(footerSocials.map((social) => social.label)).size).toBe(3);
  });

  it("describes a single commitment badge and description", () => {
    expect(footerCommitment.badge).toBe("Adoção responsável");
    expect(footerCommitment.description).toBe("Castração, vacinação e acompanhamento");
  });

  it("exposes the statement title and tagline", () => {
    expect(footerStatement.title).toBe("Cada adoção transforma duas vidas.");
    expect(footerStatement.tagline).toBe(siteTagline);
    expect(footerStatement.tagline.trim().length).toBeGreaterThan(0);
  });

  it("exposes exactly the five footer section headings without location", () => {
    expect(footerSectionHeadings).toEqual({
      contact: "Contato",
      socials: "Redes sociais",
      hours: "Horários",
      commitment: "Compromisso",
    });
    expect(Object.keys(footerSectionHeadings)).toEqual([
      "contact",
      "socials",
      "hours",
      "commitment",
    ]);
  });

  it("exposes the compact credit with Talyslan Canabarro site link", () => {
    expect(footerCredit.prefix).toBe("Criado por");
    expect(footerCredit.name).toBe("Talyslan Canabarro");
    expect(footerCredit.href).toBe("https://www.talyslan.com.br");
    expect(footerCredit.ariaLabel).toBe("Talyslan Canabarro (abre em nova aba)");
    expect(footerCredit.href.startsWith("https://")).toBe(true);
  });

  it("exposes the study project notice", () => {
    expect(footerStudyNotice).toContain("Projeto de estudo");
    expect(footerStudyNotice).toContain("não é real");
    expect(footerStudyNotice).toContain("https://www.patasamigas.org.br/");
  });

  it("no longer exports photo, CTA or contact location data", () => {
    expect("footerPhotos" in footerData).toBe(false);
    expect("footerCta" in footerData).toBe(false);
    expect("footerContact" in footerData).toBe(false);
  });
});
