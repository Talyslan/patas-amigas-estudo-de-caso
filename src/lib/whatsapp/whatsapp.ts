import { siteContact } from "@/config/contact/contact";

export const ADOPTION_MESSAGE = "Olá! Quero adotar um cão da Patas Amigas.";

export function dogAdoptionMessage(name: string): string {
  return `Olá! Quero adotar ${name} da Patas Amigas.`;
}

export function buildWhatsAppHref(message: string = ADOPTION_MESSAGE): string {
  const number = siteContact.whatsappNumber.replace(/\D/g, "");
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

export function adoptionWhatsAppHref(name?: string): string {
  return buildWhatsAppHref(name ? dogAdoptionMessage(name) : ADOPTION_MESSAGE);
}
