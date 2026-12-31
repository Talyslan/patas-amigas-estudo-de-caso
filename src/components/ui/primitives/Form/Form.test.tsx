import "@testing-library/jest-dom/vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { Form } from "@/components/ui/primitives/Form/Form";

describe("Form primitive", () => {
  it("renders a search form with accessible name and attributes", () => {
    render(
      <Form role="search" ariaLabel="Buscar cães" action="/caes" method="get" id="busca">
        <p>Campos</p>
      </Form>,
    );

    const form = screen.getByRole("search", { name: "Buscar cães" });
    expect(form).toHaveAttribute("action", "/caes");
    expect(form).toHaveAttribute("method", "get");
    expect(form).toHaveAttribute("id", "busca");
    expect(screen.getByText("Campos")).toBeInTheDocument();
  });

  it("submits through the onSubmit handler", () => {
    const handleSubmit = vi.fn((event: { preventDefault: () => void }) => {
      event.preventDefault();
    });
    render(<Form onSubmit={handleSubmit}>Enviar</Form>);

    const form = screen.getByText("Enviar").closest("form") as HTMLFormElement;
    fireEvent.submit(form);

    expect(handleSubmit).toHaveBeenCalledTimes(1);
  });

  it("renders a plain form when no role is provided", () => {
    const { container } = render(<Form>Conteúdo</Form>);

    const form = container.querySelector("form");
    expect(form).not.toBeNull();
    expect(form).not.toHaveAttribute("role");
    expect(form).toHaveClass("flex");
    expect(form).toHaveClass("sm:flex-row");
  });
});
