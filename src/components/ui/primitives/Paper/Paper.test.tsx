import "@testing-library/jest-dom/vitest";
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Paper } from "@/components/ui/primitives/Paper/Paper";

describe("Paper primitive", () => {
  it("renders a default rounded box with content", () => {
    const { container } = render(<Paper>Conteúdo</Paper>);

    const root = container.firstElementChild as HTMLElement;
    expect(root).toHaveClass("rounded-card");
    expect(root).toHaveClass("bg-cream");
    expect(root).toHaveClass("p-6");
    expect(screen.getByText("Conteúdo")).toBeInTheDocument();
  });

  it("supports the article element with full height and relative positioning", () => {
    render(
      <Paper as="article" height="full" position="relative" padding="sm" hover="lift">
        Card
      </Paper>,
    );

    const article = screen.getByRole("article");
    expect(article).toHaveClass("h-full");
    expect(article).toHaveClass("relative");
    expect(article).toHaveClass("p-4");
    expect(article).toHaveClass("hover:shadow-editorial");
    expect(article).not.toHaveClass("hover:-translate-y-1");
  });

  it("supports dark and muted tones and section or aside elements", () => {
    const { rerender } = render(
      <Paper as="section" tone="dark">
        Escuro
      </Paper>,
    );

    expect(screen.getByText("Escuro").closest("section")).toHaveClass("bg-ink-900");

    rerender(
      <Paper as="aside" tone="muted" padding="none">
        Areia
      </Paper>,
    );

    const aside = screen.getByText("Areia").closest("aside");
    expect(aside).toHaveClass("bg-sand-100");
    expect(aside).toHaveClass("p-0");
  });
});
