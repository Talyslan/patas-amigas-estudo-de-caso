import { describe, expect, it } from "vitest";
import {
  buildDogListHref,
  canonicalizeDogListParams,
  DOG_LIST_PAGE_PARAM,
  DOG_LIST_PARAM_KEYS,
  DOG_LIST_QUERY_PARAM,
  ENERGY_TO_PARAM,
  GENDER_TO_PARAM,
  hasActiveDogFilter,
  PARAM_TO_ENERGY,
  PARAM_TO_GENDER,
  PARAM_TO_SIZE,
  parseDogListParams,
  SIZE_TO_PARAM,
  type DogListParams,
  type RawSearchParams,
} from "@/features/dogs/lib/dog-params/dog-params";

describe("dog param mappings", () => {
  it("maps domain sizes, energies and genders to params and back", () => {
    expect(SIZE_TO_PARAM).toEqual({ Pequeno: "pequeno", Médio: "medio", Grande: "grande" });
    expect(PARAM_TO_SIZE).toEqual({ pequeno: "Pequeno", medio: "Médio", grande: "Grande" });
    expect(ENERGY_TO_PARAM).toEqual({ Baixa: "baixa", Média: "media", Alta: "alta" });
    expect(PARAM_TO_ENERGY).toEqual({ baixa: "Baixa", media: "Média", alta: "Alta" });
    expect(GENDER_TO_PARAM).toEqual({ Macho: "macho", Fêmea: "femea" });
    expect(PARAM_TO_GENDER).toEqual({ macho: "Macho", femea: "Fêmea" });
  });

  it("lists the canonical query keys in order", () => {
    expect(DOG_LIST_PARAM_KEYS).toEqual(["q", "porte", "energia", "sexo", "favoritos", "pagina"]);
    expect(DOG_LIST_QUERY_PARAM).toBe("q");
    expect(DOG_LIST_PAGE_PARAM).toBe("pagina");
  });
});

describe("parseDogListParams", () => {
  it("parses valid params and trims the query", () => {
    expect(
      parseDogListParams({
        q: "  luna  ",
        porte: "medio",
        energia: "alta",
        sexo: "femea",
        favoritos: "1",
        pagina: "2",
      }),
    ).toEqual({
      q: "luna",
      porte: "medio",
      energia: "alta",
      sexo: "femea",
      favoritos: true,
      pagina: 2,
    });
  });

  it("omits empty, duplicated or array query values", () => {
    expect(parseDogListParams({ q: "   " })).toEqual({});
    expect(parseDogListParams({ q: ["luna", "nina"] })).toEqual({});
    expect(parseDogListParams({ q: "" })).toEqual({});
  });

  it("preserves query case", () => {
    expect(parseDogListParams({ q: "LuNa" })).toEqual({ q: "LuNa" });
  });

  it("ignores unknown keys, invalid values, arrays, legacy adotar and empty strings", () => {
    expect(
      parseDogListParams({
        porte: "invalido",
        energia: ["alta", "baixa"],
        sexo: "",
        favoritos: "true",
        adotar: "luna",
        extra: "x",
      }),
    ).toEqual({});
  });

  it("ignores duplicate/array entries per key", () => {
    expect(parseDogListParams({ porte: ["pequeno", "grande"], sexo: ["macho"] })).toEqual({});
  });

  it("keeps favoritos true only for 1", () => {
    expect(parseDogListParams({ favoritos: "1" })).toEqual({ favoritos: true });
    expect(parseDogListParams({ favoritos: "0" })).toEqual({});
    expect(parseDogListParams({ favoritos: "true" })).toEqual({});
  });

  it("parses pagina only as positive integers above one", () => {
    expect(parseDogListParams({ pagina: "2" })).toEqual({ pagina: 2 });
    expect(parseDogListParams({ pagina: "12" })).toEqual({ pagina: 12 });
    expect(parseDogListParams({ pagina: "1" })).toEqual({});
    expect(parseDogListParams({ pagina: "0" })).toEqual({});
    expect(parseDogListParams({ pagina: "02" })).toEqual({});
    expect(parseDogListParams({ pagina: "-2" })).toEqual({});
    expect(parseDogListParams({ pagina: "1.5" })).toEqual({});
    expect(parseDogListParams({ pagina: "abc" })).toEqual({});
    expect(parseDogListParams({ pagina: ["2", "3"] })).toEqual({});
    expect(parseDogListParams({ pagina: "99999999999999999999" })).toEqual({});
  });

  it("is independent of input key order", () => {
    expect(parseDogListParams({ sexo: "macho", porte: "grande" })).toEqual(
      parseDogListParams({ porte: "grande", sexo: "macho" }),
    );
  });
});

describe("buildDogListHref", () => {
  it("builds the base path with no params", () => {
    expect(buildDogListHref({})).toBe("/caes");
  });

  it("builds the query in fixed canonical order", () => {
    expect(
      buildDogListHref({
        pagina: 2,
        favoritos: true,
        sexo: "macho",
        energia: "baixa",
        porte: "grande",
        q: "luna",
      }),
    ).toBe("/caes?q=luna&porte=grande&energia=baixa&sexo=macho&favoritos=1&pagina=2");
  });

  it("trims and encodes query values", () => {
    expect(buildDogListHref({ q: "  cão/filho  " })).toBe("/caes?q=c%C3%A3o%2Ffilho");
  });

  it("omits pagina when it is one or lower and favors non-canonical values", () => {
    expect(buildDogListHref({ pagina: 1 })).toBe("/caes");
    expect(buildDogListHref({ pagina: 0 })).toBe("/caes");
    expect(buildDogListHref({ q: "   " })).toBe("/caes");
  });

  it("merges patches and removes undefined values", () => {
    const base: DogListParams = {
      q: "luna",
      porte: "pequeno",
      energia: "alta",
      sexo: "macho",
      favoritos: true,
      pagina: 3,
    };

    expect(buildDogListHref(base, { q: "nina" })).toBe(
      "/caes?q=nina&porte=pequeno&energia=alta&sexo=macho&favoritos=1&pagina=3",
    );
    expect(buildDogListHref(base, { porte: undefined })).toBe(
      "/caes?q=luna&energia=alta&sexo=macho&favoritos=1&pagina=3",
    );
    expect(buildDogListHref(base, { favoritos: false })).toBe(
      "/caes?q=luna&porte=pequeno&energia=alta&sexo=macho&pagina=3",
    );
    expect(buildDogListHref(base, { pagina: undefined, q: undefined })).toBe(
      "/caes?porte=pequeno&energia=alta&sexo=macho&favoritos=1",
    );
  });

  it("roundtrips through parseDogListParams", () => {
    const params: DogListParams = {
      q: "luna",
      porte: "medio",
      energia: "media",
      sexo: "femea",
      favoritos: true,
      pagina: 2,
    };
    const href = buildDogListHref(params);
    const query = href.slice("/caes?".length);
    const raw = Object.fromEntries(new URLSearchParams(query)) as RawSearchParams;

    expect(parseDogListParams(raw)).toEqual(params);
  });
});

describe("canonicalizeDogListParams", () => {
  it("leaves valid params canonical without redirect", () => {
    expect(canonicalizeDogListParams({ porte: "pequeno" }, { pageCount: 2 })).toEqual({
      params: { porte: "pequeno" },
      href: "/caes?porte=pequeno",
      redirectTo: undefined,
    });
  });

  it("treats empty params as canonical", () => {
    expect(canonicalizeDogListParams({}, { pageCount: 2 })).toEqual({
      params: {},
      href: "/caes",
      redirectTo: undefined,
    });
  });

  it("drops invalid values and redirects to the valid remainder", () => {
    expect(
      canonicalizeDogListParams({ porte: "invalido", energia: "alta" }, { pageCount: 2 }),
    ).toEqual({
      params: { energia: "alta" },
      href: "/caes?energia=alta",
      redirectTo: "/caes?energia=alta",
    });
  });

  it("strips legacy adotar and unknown keys with a redirect", () => {
    expect(canonicalizeDogListParams({ adotar: "luna" }, { pageCount: 2 })).toEqual({
      params: {},
      href: "/caes",
      redirectTo: "/caes",
    });
    expect(canonicalizeDogListParams({ extra: "1", porte: "pequeno" }, { pageCount: 2 })).toEqual({
      params: { porte: "pequeno" },
      href: "/caes?porte=pequeno",
      redirectTo: "/caes?porte=pequeno",
    });
  });

  it("redirects arrays and empty values", () => {
    expect(
      canonicalizeDogListParams({ porte: ["pequeno", "medio"] }, { pageCount: 2 }).redirectTo,
    ).toBe("/caes");
    expect(canonicalizeDogListParams({ sexo: "" }, { pageCount: 2 }).redirectTo).toBe("/caes");
    expect(canonicalizeDogListParams({ favoritos: "true" }, { pageCount: 2 }).redirectTo).toBe(
      "/caes",
    );
    expect(canonicalizeDogListParams({ favoritos: "1" }, { pageCount: 2 })).toEqual({
      params: { favoritos: true },
      href: "/caes?favoritos=1",
      redirectTo: undefined,
    });
  });

  it("redirects out-of-order raw params to the canonical order", () => {
    expect(
      canonicalizeDogListParams(
        { sexo: "macho", energia: "alta", porte: "pequeno", q: "lua" },
        { pageCount: 2 },
      ),
    ).toEqual({
      params: { q: "lua", porte: "pequeno", energia: "alta", sexo: "macho" },
      href: "/caes?q=lua&porte=pequeno&energia=alta&sexo=macho",
      redirectTo: "/caes?q=lua&porte=pequeno&energia=alta&sexo=macho",
    });
  });

  it("redirects a non-trimmed query to its trimmed canonical form", () => {
    expect(canonicalizeDogListParams({ q: "  luna " }, { pageCount: 2 })).toEqual({
      params: { q: "luna" },
      href: "/caes?q=luna",
      redirectTo: "/caes?q=luna",
    });
    expect(canonicalizeDogListParams({ q: "   " }, { pageCount: 2 })).toEqual({
      params: {},
      href: "/caes",
      redirectTo: "/caes",
    });
  });

  it("keeps valid pages within the page count", () => {
    expect(canonicalizeDogListParams({ pagina: "2" }, { pageCount: 2 })).toEqual({
      params: { pagina: 2 },
      href: "/caes?pagina=2",
      redirectTo: undefined,
    });
  });

  it("drops pagina when there is only one page", () => {
    expect(canonicalizeDogListParams({ pagina: "2" }, { pageCount: 1 })).toEqual({
      params: {},
      href: "/caes",
      redirectTo: "/caes",
    });
    expect(canonicalizeDogListParams({ pagina: "2" }, { pageCount: 0 })).toEqual({
      params: {},
      href: "/caes",
      redirectTo: "/caes",
    });
  });

  it("clamps pagina above the page count", () => {
    expect(canonicalizeDogListParams({ pagina: "5" }, { pageCount: 2 })).toEqual({
      params: { pagina: 2 },
      href: "/caes?pagina=2",
      redirectTo: "/caes?pagina=2",
    });
  });

  it("redirects invalid pagina values while keeping valid filters", () => {
    expect(canonicalizeDogListParams({ pagina: "0", porte: "grande" }, { pageCount: 2 })).toEqual({
      params: { porte: "grande" },
      href: "/caes?porte=grande",
      redirectTo: "/caes?porte=grande",
    });
  });

  it("renders all params in canonical order", () => {
    const result = canonicalizeDogListParams(
      {
        q: "lua",
        porte: "pequeno",
        energia: "baixa",
        sexo: "femea",
        favoritos: "1",
        pagina: "2",
      },
      { pageCount: 3 },
    );

    expect(result.params).toEqual({
      q: "lua",
      porte: "pequeno",
      energia: "baixa",
      sexo: "femea",
      favoritos: true,
      pagina: 2,
    });
    expect(result.href).toBe(
      "/caes?q=lua&porte=pequeno&energia=baixa&sexo=femea&favoritos=1&pagina=2",
    );
    expect(result.redirectTo).toBeUndefined();
  });
});

describe("hasActiveDogFilter", () => {
  it("is false for empty params, whitespace query and pagina alone", () => {
    expect(hasActiveDogFilter({})).toBe(false);
    expect(hasActiveDogFilter({ q: "   " })).toBe(false);
    expect(hasActiveDogFilter({ pagina: 2 })).toBe(false);
  });

  it("is true for query and every filter field", () => {
    expect(hasActiveDogFilter({ q: "lua" })).toBe(true);
    expect(hasActiveDogFilter({ porte: "pequeno" })).toBe(true);
    expect(hasActiveDogFilter({ energia: "alta" })).toBe(true);
    expect(hasActiveDogFilter({ sexo: "femea" })).toBe(true);
    expect(hasActiveDogFilter({ favoritos: true })).toBe(true);
  });
});
