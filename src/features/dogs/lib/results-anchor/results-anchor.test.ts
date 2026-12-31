import { describe, expect, it } from "vitest";
import {
  DOG_RESULTS_ID,
  withDogResultsAnchor,
} from "@/features/dogs/lib/results-anchor/results-anchor";

describe("results-anchor helpers", () => {
  it("exposes the results section id", () => {
    expect(DOG_RESULTS_ID).toBe("caes-resultados");
  });

  it("appends the results anchor to listing hrefs", () => {
    expect(withDogResultsAnchor("/caes")).toBe("/caes#caes-resultados");
    expect(withDogResultsAnchor("/caes?porte=pequeno&pagina=2")).toBe(
      "/caes?porte=pequeno&pagina=2#caes-resultados",
    );
  });
});
