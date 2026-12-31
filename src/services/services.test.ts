import { describe, expect, it } from "vitest";
import { dogs, dogSlugs } from "@/features/dogs/data/dogs/dogs";
import { dogService, mockApiResponse } from "@/services";

describe("mockApiResponse", () => {
  it("resolves a cloned copy of the mock data", async () => {
    const source = { name: "Patas Amigas" };
    const response = await mockApiResponse(source);

    expect(response).toEqual(source);
    expect(response).not.toBe(source);
  });
});

describe("DogService", () => {
  it("returns the dog catalog, slugs and individual dogs", async () => {
    const [list, slugs, bolinha, missing] = await Promise.all([
      dogService.list(),
      dogService.listSlugs(),
      dogService.getBySlug("bolinha"),
      dogService.getBySlug("inexistente"),
    ]);

    expect(list).toEqual(dogs);
    expect(slugs).toEqual(dogSlugs);
    expect(bolinha).toEqual(dogs[0]);
    expect(bolinha).not.toBe(dogs[0]);
    expect(missing).toBeUndefined();
  });

  it("filters dogs like the REST list endpoint", async () => {
    const [small, named, mixed, none] = await Promise.all([
      dogService.list({ porte: "pequeno" }),
      dogService.list({ q: "luna" }),
      dogService.list({ q: "rex", porte: "grande" }),
      dogService.list({ q: "nao-existe" }),
    ]);

    expect(small.map((dog) => dog.slug)).toEqual(["tofu", "nina", "bento", "pipoca"]);
    expect(named.map((dog) => dog.slug)).toEqual(["luna"]);
    expect(mixed.map((dog) => dog.slug)).toEqual(["rex"]);
    expect(none).toEqual([]);
  });
});
