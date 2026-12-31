import { describe, expect, it } from "vitest";
import {
  ageLabel,
  dogCountLabel,
  dogResultsStatusLabel,
  getDogCardFacts,
  getDogFacts,
} from "@/lib/dog-format/dog-format";
import type { Dog } from "@/types/dog";

const dog: Dog = {
  id: "1",
  slug: "bolinha",
  name: "Bolinha",
  breed: "SRD",
  ageYears: 2,
  size: "Médio",
  gender: "Macho",
  energy: "Alta",
  traits: ["Brincalhão"],
  description: "Adora correr atrás de bolinhas.",
  photos: [
    {
      src: "/images/dogs/bolinha.webp",
      alt: "Cachorro caramelo",
      width: 800,
      height: 1000,
    },
  ],
};

describe("dog-format helpers", () => {
  it("formats age labels for 0, 1 and plural years", () => {
    expect(ageLabel(0)).toBe("0 anos");
    expect(ageLabel(1)).toBe("1 ano");
    expect(ageLabel(2)).toBe("2 anos");
    expect(ageLabel(10)).toBe("10 anos");
  });

  it("builds dog facts in the canonical age, size, gender, energy order with tones", () => {
    expect(getDogFacts(dog)).toEqual([
      { key: "age", label: "Idade: 2 anos", tone: "clay" },
      { key: "size", label: "Tamanho médio", tone: "ochre" },
      { key: "gender", label: "Sexo masculino", tone: "neutral" },
      { key: "energy", label: "Energia alta", tone: "moss" },
    ]);
  });

  it("summarizes card facts as short one-word badges", () => {
    expect(getDogCardFacts(dog)).toEqual([
      { key: "age", label: "Jovem", tone: "clay" },
      { key: "size", label: "Médio", tone: "ochre" },
      { key: "gender", label: "Macho", tone: "neutral" },
      { key: "energy", label: "Alta", tone: "moss" },
    ]);
    expect(getDogCardFacts({ ...dog, ageYears: 4 })[0].label).toBe("Adulto");
    expect(getDogCardFacts({ ...dog, ageYears: 7 })[0].label).toBe("Sênior");
  });

  it("uses singular age inside getDogFacts", () => {
    expect(getDogFacts({ ...dog, ageYears: 1 })[0]).toEqual({
      key: "age",
      label: "Idade: 1 ano",
      tone: "clay",
    });
  });

  it("formats size labels for every size", () => {
    expect(getDogFacts({ ...dog, size: "Pequeno" })[1].label).toBe("Tamanho pequeno");
    expect(getDogFacts({ ...dog, size: "Médio" })[1].label).toBe("Tamanho médio");
    expect(getDogFacts({ ...dog, size: "Grande" })[1].label).toBe("Tamanho grande");
  });

  it("formats gender and energy labels for every option", () => {
    expect(getDogFacts({ ...dog, gender: "Macho" })[2].label).toBe("Sexo masculino");
    expect(getDogFacts({ ...dog, gender: "Fêmea" })[2].label).toBe("Sexo feminino");
    expect(getDogFacts({ ...dog, energy: "Baixa" })[3].label).toBe("Energia baixa");
    expect(getDogFacts({ ...dog, energy: "Média" })[3].label).toBe("Energia média");
    expect(getDogFacts({ ...dog, energy: "Alta" })[3].label).toBe("Energia alta");
  });

  it("pluralizes dog result counts", () => {
    expect(dogCountLabel(0)).toBe("0 cães encontrados");
    expect(dogCountLabel(1)).toBe("1 cão encontrado");
    expect(dogCountLabel(2)).toBe("2 cães encontrados");
    expect(dogCountLabel(12)).toBe("12 cães encontrados");
  });

  it("appends saved favorites with singular and plural labels", () => {
    expect(dogResultsStatusLabel(12, 0)).toBe("12 cães encontrados");
    expect(dogResultsStatusLabel(12, 1)).toBe("12 cães encontrados · 1 favorito salvo");
    expect(dogResultsStatusLabel(12, 2)).toBe("12 cães encontrados · 2 favoritos salvos");
    expect(dogResultsStatusLabel(1, 1)).toBe("1 cão encontrado · 1 favorito salvo");
    expect(dogResultsStatusLabel(0, 0)).toBe("0 cães encontrados");
  });
});
