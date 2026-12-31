import "@testing-library/jest-dom/vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { Input } from "@/components/ui/primitives/Input/Input";

describe("Input primitive", () => {
  it("associates a visible label with the input", () => {
    render(
      <Input
        name="q"
        label="Buscar cães"
        type="search"
        placeholder="Nome ou raça"
        defaultValue="luna"
      />,
    );

    const input = screen.getByLabelText("Buscar cães");
    expect(input).toHaveAttribute("type", "search");
    expect(input).toHaveAttribute("name", "q");
    expect(input).toHaveAttribute("placeholder", "Nome ou raça");
    expect(input).toHaveValue("luna");
    expect(input).toHaveAttribute("id", "input-q");
    expect(input).toHaveClass("rounded-pill");
  });

  it("hides the label visually while keeping it accessible", () => {
    render(<Input name="q" label="Buscar cães" hideLabel />);

    const input = screen.getByLabelText("Buscar cães");
    expect(input).toBeInTheDocument();
    expect(screen.getByText("Buscar cães")).toHaveClass("sr-only");
  });

  it("supports aria-label without a visible label", () => {
    render(<Input name="q" ariaLabel="Buscar" required autoComplete="off" />);

    const input = screen.getByLabelText("Buscar");
    expect(input).toBeRequired();
    expect(input).toHaveAttribute("autocomplete", "off");
    expect(input).toHaveAttribute("type", "text");
  });

  it("renders only a hidden input for hidden type", () => {
    const { container } = render(<Input type="hidden" name="favoritos" value="1" />);

    const input = container.querySelector("input");
    expect(input).toHaveAttribute("type", "hidden");
    expect(input).toHaveAttribute("name", "favoritos");
    expect(input).toHaveValue("1");
    expect(container.querySelector("label")).toBeNull();
  });

  it("forwards change events", () => {
    const handleChange = vi.fn();
    render(<Input name="q" ariaLabel="Buscar" onChange={handleChange} />);

    fireEvent.change(screen.getByLabelText("Buscar"), { target: { value: "nina" } });

    expect(handleChange).toHaveBeenCalledTimes(1);
    expect(screen.getByLabelText("Buscar")).toHaveValue("nina");
  });
});
