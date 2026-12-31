import "@testing-library/jest-dom/vitest";
import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { DogFacts } from "@/features/dogs/components/DogFacts/DogFacts";
import { dogs } from "@/features/dogs/data/dogs/dogs";

const badgeTexts = (container: HTMLElement) =>
  Array.from(container.firstElementChild?.children ?? []).map((element) => element.textContent);

const badgeTones = (container: HTMLElement) =>
  Array.from(container.firstElementChild?.children ?? []).map((element) => element.className);

describe("DogFacts component", () => {
  it("renders singular age facts in canonical order with tones", () => {
    const { container } = render(<DogFacts dog={dogs[2]} />);

    expect(badgeTexts(container)).toEqual([
      "Idade: 1 ano",
      "Tamanho pequeno",
      "Sexo masculino",
      "Energia média",
    ]);
    const tones = badgeTones(container);
    expect(tones[0]).toContain("bg-clay-100");
    expect(tones[1]).toContain("bg-ochre-200");
    expect(tones[2]).toContain("bg-ink-100");
    expect(tones[3]).toContain("bg-moss-100");
  });

  it("renders plural age and current size and energy labels", () => {
    const { container } = render(<DogFacts dog={dogs[0]} />);

    expect(badgeTexts(container)).toEqual([
      "Idade: 2 anos",
      "Tamanho médio",
      "Sexo masculino",
      "Energia alta",
    ]);
  });

  it("renders female facts", () => {
    const { container } = render(<DogFacts dog={dogs[1]} />);

    expect(badgeTexts(container)).toEqual([
      "Idade: 4 anos",
      "Tamanho médio",
      "Sexo feminino",
      "Energia alta",
    ]);
  });
});
