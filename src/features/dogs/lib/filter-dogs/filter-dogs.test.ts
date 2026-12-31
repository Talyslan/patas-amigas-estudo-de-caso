import { describe, expect, it } from "vitest";
import { dogs } from "@/features/dogs/data/dogs/dogs";
import { filterDogs } from "@/features/dogs/lib/filter-dogs/filter-dogs";
import type { Dog } from "@/types/dog";

const makeDog = (
  id: string,
  name: string,
  size: Dog["size"],
  energy: Dog["energy"],
  gender: Dog["gender"],
  overrides: Partial<Dog> = {},
): Dog => ({
  id,
  slug: id,
  name,
  breed: "SRD",
  ageYears: 2,
  size,
  gender,
  energy,
  traits: ["Sociável"],
  description: "Cão de teste",
  photos: [{ src: `/images/dogs/${id}.webp`, alt: name, width: 800, height: 1000 }],
  ...overrides,
});

const fixtures: Dog[] = [
  makeDog("tofu", "Tofu", "Pequeno", "Média", "Macho"),
  makeDog("nina", "Nina", "Pequeno", "Baixa", "Fêmea"),
  makeDog("bolinha", "Bolinha", "Médio", "Alta", "Macho"),
  makeDog("luna", "Luna", "Médio", "Alta", "Fêmea"),
];

const accents: Dog[] = [
  makeDog("trovao", "Trovão", "Grande", "Baixa", "Macho", {
    breed: "Fila Brasileiro mix",
    traits: ["Protetor", "Calmo"],
    description: "Cão calmo e protetor para o dia a dia.",
  }),
  makeDog("luna", "Luna", "Médio", "Alta", "Fêmea", {
    breed: "Border Collie mix",
    traits: ["Inteligente"],
    description: "Cheia de energia para brincar.",
  }),
  makeDog("nina", "Nina", "Pequeno", "Baixa", "Fêmea", {
    breed: "Poodle",
    traits: ["Manhosa"],
    description: "Uma senhora elegante que só quer um sofá quentinho.",
  }),
];

const names = (result: Dog[]) => result.map((dog) => dog.name);

describe("filterDogs", () => {
  it("returns all dogs when params are empty", () => {
    expect(names(filterDogs(fixtures, {}))).toEqual(["Tofu", "Nina", "Bolinha", "Luna"]);
  });

  it("filters small dogs", () => {
    expect(names(filterDogs(fixtures, { porte: "pequeno" }))).toEqual(["Tofu", "Nina"]);
  });

  it("combines size, energy and gender with AND semantics", () => {
    expect(names(filterDogs(fixtures, { porte: "medio", sexo: "femea" }))).toEqual(["Luna"]);
    expect(names(filterDogs(fixtures, { energia: "alta", sexo: "macho" }))).toEqual(["Bolinha"]);
    expect(filterDogs(fixtures, { porte: "pequeno", energia: "alta" })).toEqual([]);
  });

  it("filters favorites when favoritos is true", () => {
    expect(names(filterDogs(fixtures, { favoritos: true }, ["tofu", "luna"]))).toEqual([
      "Tofu",
      "Luna",
    ]);
  });

  it("returns an empty list for favoritos with no favorite ids", () => {
    expect(filterDogs(fixtures, { favoritos: true }, [])).toEqual([]);
    expect(filterDogs(fixtures, { favoritos: true })).toEqual([]);
  });

  it("combines favorites with other filters", () => {
    expect(
      names(filterDogs(fixtures, { favoritos: true, porte: "pequeno" }, ["tofu", "bolinha"])),
    ).toEqual(["Tofu"]);
  });

  it("matches the current catalogue distributions per filter", () => {
    expect(filterDogs(dogs, { porte: "pequeno" })).toHaveLength(4);
    expect(filterDogs(dogs, { porte: "medio" })).toHaveLength(4);
    expect(filterDogs(dogs, { porte: "grande" })).toHaveLength(4);
    expect(filterDogs(dogs, { sexo: "macho" })).toHaveLength(6);
    expect(filterDogs(dogs, { sexo: "femea" })).toHaveLength(6);
    expect(filterDogs(dogs, { energia: "alta" })).toHaveLength(5);
    expect(filterDogs(dogs, { energia: "media" })).toHaveLength(4);
    expect(filterDogs(dogs, { energia: "baixa" })).toHaveLength(3);
  });

  it("matches queries case-insensitively and accent-insensitively across name, breed, traits and description", () => {
    expect(names(filterDogs(accents, { q: "trovao" }))).toEqual(["Trovão"]);
    expect(names(filterDogs(accents, { q: "TROVÃO" }))).toEqual(["Trovão"]);
    expect(names(filterDogs(accents, { q: "fila" }))).toEqual(["Trovão"]);
    expect(names(filterDogs(accents, { q: "inteligente" }))).toEqual(["Luna"]);
    expect(names(filterDogs(accents, { q: "energia" }))).toEqual(["Luna"]);
    expect(names(filterDogs(accents, { q: "CAO" }))).toEqual(["Trovão"]);
    expect(names(filterDogs(accents, { q: "SOFÁ" }))).toEqual(["Nina"]);
  });

  it("trims queries and ignores an empty query", () => {
    expect(names(filterDogs(accents, { q: "  fila  " }))).toEqual(["Trovão"]);
    expect(names(filterDogs(accents, { q: "   " }))).toEqual(["Trovão", "Luna", "Nina"]);
    expect(names(filterDogs(accents, {}))).toEqual(["Trovão", "Luna", "Nina"]);
  });

  it("combines query with filters", () => {
    expect(names(filterDogs(accents, { q: "cao", sexo: "macho" }))).toEqual(["Trovão"]);
    expect(filterDogs(accents, { q: "inteligente", sexo: "macho" })).toEqual([]);
  });

  it("does not mutate the input list", () => {
    const snapshot = fixtures.map((dog) => dog.id);
    filterDogs(fixtures, { porte: "pequeno", favoritos: true }, ["tofu"]);

    expect(fixtures.map((dog) => dog.id)).toEqual(snapshot);
  });
});
