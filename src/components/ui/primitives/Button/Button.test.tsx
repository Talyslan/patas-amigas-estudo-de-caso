import "@testing-library/jest-dom/vitest";
import { createRef } from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { Button } from "@/components/ui/primitives/Button/Button";

describe("Button primitive", () => {
  it("renders children with type button default and pointer cursor", () => {
    render(<Button>Adotar</Button>);

    const button = screen.getByRole("button", { name: "Adotar" });
    expect(button).toHaveAttribute("type", "button");
    expect(button).toHaveClass("cursor-pointer");
  });

  it("exposes variant, size and fullWidth classes", () => {
    render(
      <Button variant="outline" size="lg" fullWidth>
        Enviar
      </Button>,
    );

    const button = screen.getByRole("button", { name: "Enviar" });
    expect(button).toHaveClass("border-ink-900");
    expect(button).toHaveClass("min-h-14");
    expect(button).toHaveClass("py-3");
    expect(button).toHaveClass("leading-tight");
    expect(button).toHaveClass("text-center");
    expect(button).toHaveClass("sm:whitespace-nowrap");
    expect(button).toHaveClass("w-full");
  });

  it("provides an xs compact size without responsive nowrap", () => {
    render(
      <Button size="xs" variant="primary">
        Adotar
      </Button>,
    );

    const button = screen.getByRole("button", { name: "Adotar" });
    expect(button).toHaveClass("h-7");
    expect(button).toHaveClass("px-2");
    expect(button).toHaveClass("text-[0.6rem]");
    expect(button).not.toHaveClass("min-h-10");
    expect(button).not.toHaveClass("sm:whitespace-nowrap");
  });

  it("uses the darker clay hover on primary buttons", () => {
    render(<Button>Adotar</Button>);

    expect(screen.getByRole("button", { name: "Adotar" })).toHaveClass("hover:bg-clay-700");
  });

  it("provides an overlay variant for actions over photos", () => {
    render(
      <Button variant="overlay" size="icon" aria-label="Favoritar">
        ♥
      </Button>,
    );

    const button = screen.getByRole("button", { name: "Favoritar" });
    expect(button).toHaveClass("bg-cream/95");
    expect(button).toHaveClass("text-ink-900");
    expect(button).toHaveClass("hover:bg-cream");
  });

  it("supports a dark tone for ghost buttons over media", () => {
    render(
      <Button variant="ghost" tone="dark" aria-label="Abrir menu">
        Menu
      </Button>,
    );

    const button = screen.getByRole("button", { name: "Abrir menu" });
    expect(button).toHaveClass("text-cream");
    expect(button).toHaveClass("hover:bg-cream/10");
  });

  it("preserves disabled styling conventions", () => {
    render(<Button disabled>Indisponível</Button>);

    const button = screen.getByRole("button", { name: "Indisponível" });
    expect(button).toBeDisabled();
    expect(button).toHaveClass("disabled:cursor-not-allowed");
  });

  it("fires the click handler", () => {
    const handleClick = vi.fn();
    render(<Button onClick={handleClick}>Clicar</Button>);

    fireEvent.click(screen.getByRole("button", { name: "Clicar" }));
    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  it("forwards the ref to the native button element", () => {
    const ref = createRef<HTMLButtonElement>();
    render(<Button ref={ref}>Menu</Button>);

    expect(ref.current).toBe(screen.getByRole("button", { name: "Menu" }));
  });
});
