import "@testing-library/jest-dom/vitest";
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Container } from "@/components/ui/primitives/Container/Container";

describe("Container primitive", () => {
  it("uses the global max width and horizontal padding", () => {
    const { container } = render(<Container>Conteúdo</Container>);

    const root = container.firstElementChild as HTMLElement;
    expect(root).toHaveClass("mx-auto");
    expect(root).toHaveClass("w-full");
    expect(root).toHaveClass("px-6");
    expect(root).toHaveClass("max-w-[1600px]");
    expect(screen.getByText("Conteúdo")).toBeInTheDocument();
  });

  it("merges consumer class names", () => {
    const { container } = render(<Container className="mt-4">Extra</Container>);

    expect(container.firstElementChild).toHaveClass("mt-4");
    expect(container.firstElementChild).toHaveClass("max-w-[1600px]");
  });
});
