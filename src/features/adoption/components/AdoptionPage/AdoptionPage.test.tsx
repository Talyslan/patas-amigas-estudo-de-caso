import "@testing-library/jest-dom/vitest";
import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { AdoptionPage } from "@/features/adoption/components/AdoptionPage/AdoptionPage";

vi.mock("motion/react", async () => await import("@/test-utils/motion-mock"));

describe("AdoptionPage component", () => {
  it("renders a single h1 with hero image and copy", async () => {
    render(await AdoptionPage());

    expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
    expect(
      screen.getByRole("heading", { level: 1, name: "Adotar em três passos simples" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("img", {
        name: "Família sentada em um tapete olhando para um cachorro marrom.",
      }),
    ).toBeInTheDocument();
  });

  it("renders the three numbered adoption steps", async () => {
    render(await AdoptionPage());

    expect(
      screen.getByRole("heading", { level: 2, name: "Como funciona a adoção" }),
    ).toBeInTheDocument();
    ["01", "02", "03"].forEach((step) => {
      expect(screen.getByText(step)).toBeInTheDocument();
    });
    ["Escolha seu cão", "Converse com a ONG", "Leve para casa"].forEach((title) => {
      const heading = screen.getByRole("heading", { level: 3, name: title });
      expect(heading).toBeInTheDocument();
      expect(heading.closest(".h-full")).not.toBeNull();
    });
  });

  it("renders the responsible adoption guidance section with commitments", async () => {
    render(await AdoptionPage());

    expect(screen.getByText("Sobre a ONG")).toBeInTheDocument();
    expect(
      screen.getByRole("heading", {
        level: 2,
        name: "Orientação para adoção responsável",
      }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { level: 3, name: "Adoção responsável" }),
    ).toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 3, name: "Cuidado contínuo" })).toBeInTheDocument();
  });

  it("links guidance and final CTAs to ONG and dogs routes", async () => {
    render(await AdoptionPage());

    expect(screen.getByRole("link", { name: "Conhecer a ONG" })).toHaveAttribute("href", "/ong");
    expect(
      screen.getByRole("heading", { level: 2, name: "Pronto para conhecer os cães?" }),
    ).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Ver cães para adoção" })).toHaveAttribute(
      "href",
      "/caes",
    );
  });
});
