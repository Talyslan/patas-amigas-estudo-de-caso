import { describe, expect, it } from "vitest";
import { siteContact } from "@/config/contact/contact";
import {
  ADOPTION_MESSAGE,
  adoptionWhatsAppHref,
  buildWhatsAppHref,
  dogAdoptionMessage,
} from "@/lib/whatsapp/whatsapp";

const decodeMessage = (href: string) => {
  const url = new URL(href);
  return url.searchParams.get("text");
};

describe("whatsapp helpers", () => {
  it("exposes the generic adoption message", () => {
    expect(ADOPTION_MESSAGE).toBe("Olá! Quero adotar um cão da Patas Amigas.");
  });

  it("builds a per-dog adoption message", () => {
    expect(dogAdoptionMessage("Bolinha")).toBe("Olá! Quero adotar Bolinha da Patas Amigas.");
    expect(dogAdoptionMessage("Trovão")).toBe("Olá! Quero adotar Trovão da Patas Amigas.");
  });

  it("builds an encoded wa.me link with the normalized number", () => {
    const href = buildWhatsAppHref("Olá! Teste de mensagem.");
    const number = siteContact.whatsappNumber.replace(/\D/g, "");

    expect(href.startsWith(`https://wa.me/${number}?text=`)).toBe(true);
    expect(number).toBe("550000000000");
    expect(href).not.toContain(" ");
    expect(decodeMessage(href)).toBe("Olá! Teste de mensagem.");
  });

  it("defaults buildWhatsAppHref to the generic message", () => {
    const href = buildWhatsAppHref();

    expect(href).toBe(`https://wa.me/550000000000?text=${encodeURIComponent(ADOPTION_MESSAGE)}`);
    expect(decodeMessage(href)).toBe(ADOPTION_MESSAGE);
  });

  it("builds generic and per-dog adoption links", () => {
    expect(adoptionWhatsAppHref()).toBe(buildWhatsAppHref(ADOPTION_MESSAGE));
    expect(adoptionWhatsAppHref("")).toBe(buildWhatsAppHref(ADOPTION_MESSAGE));
    expect(adoptionWhatsAppHref("Bolinha")).toBe(
      `https://wa.me/550000000000?text=${encodeURIComponent(dogAdoptionMessage("Bolinha"))}`,
    );
    expect(decodeMessage(adoptionWhatsAppHref("Trovão"))).toBe(
      "Olá! Quero adotar Trovão da Patas Amigas.",
    );
  });
});
