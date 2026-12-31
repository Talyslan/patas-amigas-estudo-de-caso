import "@testing-library/jest-dom/vitest";
import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { NgoPage } from "@/features/ong/components/NgoPage/NgoPage";

vi.mock("motion/react", async () => await import("@/test-utils/motion-mock"));

describe("NgoPage component", () => {
  it("renders a single h1 and the story section with images", async () => {
    render(await NgoPage());

    expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
    expect(
      screen.getByRole("heading", {
        level: 1,
        name: "Uma rede de cuidado feita por pessoas que amam cães",
      }),
    ).toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 2, name: "Nossa história" })).toBeInTheDocument();
    expect(
      screen.getByRole("img", { name: "Duas pessoas abraçadas ao seu cachorro de estimação." }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("img", {
        name: "Momento afetuoso durante a adoção de um cão cego.",
      }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("img", {
        name: "Passeadores de cães aproveitando um passeio ensolarado ao ar livre.",
      }),
    ).toBeInTheDocument();
  });

  it("renders the four impact stats with final CountUp values inside full-height cards", async () => {
    render(await NgoPage());

    ["+45", "+320", "12", "80+"].forEach((value) => {
      const stat = screen.getByText(value);
      expect(stat).toBeInTheDocument();
      expect(stat.closest(".h-full")).not.toBeNull();
    });
    [
      "cães acolhidos e cuidados",
      "adoções responsáveis realizadas",
      "anos protegendo animais",
      "voluntários apaixonados",
    ].forEach((label) => {
      expect(screen.getByText(label)).toBeInTheDocument();
    });
  });

  it("renders the commitments with title and description", async () => {
    render(await NgoPage());

    expect(
      screen.getByRole("heading", { level: 3, name: "Adoção responsável" }),
    ).toBeInTheDocument();
    expect(
      screen.getByText("Orientação e acompanhamento de perto em cada adoção."),
    ).toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 3, name: "Cuidado contínuo" })).toBeInTheDocument();
    expect(screen.getByText("Castração, vacinação e acompanhamento")).toBeInTheDocument();
  });

  it("links the community CTAs to adoption and dogs routes", async () => {
    render(await NgoPage());

    expect(screen.getByRole("link", { name: "Como adotar" })).toHaveAttribute("href", "/adocao");
    expect(screen.getByRole("link", { name: "Ver cães" })).toHaveAttribute("href", "/caes");
    expect(
      screen.getByRole("heading", { level: 2, name: "Faça parte dessa rede" }),
    ).toBeInTheDocument();
  });
});
