import { describe, expect, it } from "vitest";
import { siteContact } from "@/config/contact/contact";

describe("siteContact config", () => {
  it("exposes the contact values", () => {
    expect(siteContact.email).toBe("contato@patasamigas.example");
    expect(siteContact.email.endsWith(".example")).toBe(true);
    expect(siteContact.phone).toBe("+550000000000");
    expect(siteContact.phone).toMatch(/^\+\d+$/);
    expect(siteContact.phoneDisplay).toBe("(00) 00000-0000");
    expect(siteContact.address).toBe("Rua dos Bichos, 123 — São Paulo, SP");
    expect(siteContact.hours).toBe("Visitas com agendamento");
    expect(siteContact.whatsappNumber).toBe("550000000000");
  });

  it("encodes the address into the Google Maps URL", () => {
    const expected = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(siteContact.address)}`;

    expect(siteContact.mapsUrl).toBe(expected);
    expect(siteContact.mapsUrl.startsWith("https://www.google.com/maps/")).toBe(true);
    expect(siteContact.mapsUrl).toContain(encodeURIComponent("São Paulo"));
  });
});
