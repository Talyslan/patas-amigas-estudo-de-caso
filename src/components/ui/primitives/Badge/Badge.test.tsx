import "@testing-library/jest-dom/vitest";
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Badge } from "@/components/ui/primitives/Badge/Badge";

describe("Badge primitive", () => {
  it("renders the default neutral pill", () => {
    render(<Badge>Disponível</Badge>);

    const badge = screen.getByText("Disponível");
    expect(badge).toHaveClass("bg-ink-100");
    expect(badge).toHaveClass("rounded-pill");
    expect(badge).toHaveClass("px-3");
  });

  it("supports the inverted tone over dark surfaces", () => {
    render(<Badge tone="inverted">Adoção responsável</Badge>);

    const badge = screen.getByText("Adoção responsável");
    expect(badge).toHaveClass("bg-ink-950/45");
    expect(badge).toHaveClass("text-cream");
  });

  it("renders a bare badge without background or padding", () => {
    render(
      <Badge variant="bare" tone="inverted">
        Adoção responsável
      </Badge>,
    );

    const badge = screen.getByText("Adoção responsável");
    expect(badge).toHaveClass("bg-transparent");
    expect(badge).toHaveClass("p-0");
    expect(badge).toHaveClass("gap-2");
    expect(badge).toHaveClass("[text-shadow:0_1px_3px_rgb(23_17_15/0.85)]");
    expect(badge).not.toHaveClass("rounded-pill");
  });

  it("keeps bare light-tone badges free of text shadow", () => {
    render(<Badge variant="bare">Disponível</Badge>);

    expect(screen.getByText("Disponível")).not.toHaveClass(
      "[text-shadow:0_1px_3px_rgb(23_17_15/0.85)]",
    );
  });

  it("supports clay, ochre and moss tones", () => {
    render(
      <>
        <Badge tone="clay">Clay</Badge>
        <Badge tone="ochre">Ochre</Badge>
        <Badge tone="moss">Moss</Badge>
      </>,
    );

    expect(screen.getByText("Clay")).toHaveClass("bg-clay-100");
    expect(screen.getByText("Ochre")).toHaveClass("bg-ochre-200");
    expect(screen.getByText("Moss")).toHaveClass("bg-moss-100");
  });
});
