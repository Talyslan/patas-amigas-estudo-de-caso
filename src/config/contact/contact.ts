import type { ContactInfo } from "@/types/navigation";

const siteAddress = "Rua dos Bichos, 123 — São Paulo, SP";

export const siteContact = {
  email: "contato@patasamigas.example",
  phone: "+550000000000",
  phoneDisplay: "(00) 00000-0000",
  address: siteAddress,
  hours: "Visitas com agendamento",
  whatsappNumber: "550000000000",
  mapsUrl: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(siteAddress)}`,
} as const satisfies ContactInfo & {
  whatsappNumber: string;
  mapsUrl: string;
};
