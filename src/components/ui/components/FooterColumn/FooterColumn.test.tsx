import "@testing-library/jest-dom/vitest";
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { FooterColumn } from "@/components/ui/components/FooterColumn/FooterColumn";

describe("FooterColumn component", () => {
  it("renders an h3 title with its content", () => {
    render(<FooterColumn title="Explorar">Conteúdo da coluna</FooterColumn>);

    expect(screen.getByRole("heading", { level: 3, name: "Explorar" })).toBeInTheDocument();
    expect(screen.getByText("Conteúdo da coluna")).toBeInTheDocument();
  });

  it("renders the dark tone variant with the same heading and content", () => {
    render(
      <FooterColumn title="Compromisso" tone="dark">
        Adoção responsável
      </FooterColumn>,
    );

    expect(screen.getByRole("heading", { level: 3, name: "Compromisso" })).toBeInTheDocument();
    expect(screen.getByText("Adoção responsável")).toBeInTheDocument();
  });
});
