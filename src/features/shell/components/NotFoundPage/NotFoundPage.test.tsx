import "@testing-library/jest-dom/vitest";
import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { NotFoundPage } from "@/features/shell/components/NotFoundPage/NotFoundPage";
import { notFoundCopy, notFoundImage } from "@/features/shell/data/site/site";

vi.mock("motion/react", async () => await import("@/test-utils/motion-mock"));

describe("NotFoundPage component", () => {
  it("renders the 404 copy, image and recovery links", () => {
    render(<NotFoundPage copy={notFoundCopy} image={notFoundImage} />);

    expect(screen.getByText("Página não encontrada")).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { level: 1, name: "Esta página saiu para passear" }),
    ).toBeInTheDocument();
    expect(
      screen.getByText(
        "Não encontramos o que você procurava, mas ainda há muitos cães esperando por um lar.",
      ),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("img", {
        name: "Cachorro marrom feliz aproveitando um dia ensolarado ao ar livre.",
      }),
    ).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Voltar ao início" })).toHaveAttribute("href", "/");
    expect(screen.getByRole("link", { name: "Ver cães para adoção" })).toHaveAttribute(
      "href",
      "/caes",
    );
  });
});
