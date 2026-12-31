import "@testing-library/jest-dom/vitest";
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Link } from "@/components/ui/primitives/Link/Link";

describe("Link primitive", () => {
  it("renders an anchor with href and pointer cursor", () => {
    render(<Link href="/caes">Cães</Link>);

    const link = screen.getByRole("link", { name: "Cães" });
    expect(link).toHaveAttribute("href", "/caes");
    expect(link).toHaveClass("cursor-pointer");
    expect(link).not.toHaveAttribute("aria-current");
  });

  it("marks active links with the default page token", () => {
    render(
      <Link href="/caes" active>
        Cães
      </Link>,
    );

    expect(screen.getByRole("link", { name: "Cães" })).toHaveAttribute("aria-current", "page");
  });

  it("supports a custom active token, variant and tone", () => {
    render(
      <Link href="/caes" variant="nav" tone="dark" active activeToken="true">
        Cães
      </Link>,
    );

    const link = screen.getByRole("link", { name: "Cães" });
    expect(link).toHaveAttribute("aria-current", "true");
    expect(link).toHaveClass("rounded-pill");
    expect(link).toHaveClass("text-clay-200");
  });

  it("allows long labels to wrap using min height and vertical padding", () => {
    render(
      <Link href="/caes" variant="primary" size="lg">
        Como funciona a adoção
      </Link>,
    );

    const link = screen.getByRole("link", { name: "Como funciona a adoção" });
    expect(link).toHaveClass("min-h-14");
    expect(link).toHaveClass("py-3");
    expect(link).toHaveClass("leading-tight");
    expect(link).toHaveClass("text-center");
    expect(link).toHaveClass("hover:bg-clay-700");
    expect(link).toHaveClass("sm:whitespace-nowrap");
  });

  it("aligns subtle and link variants to the start", () => {
    render(
      <>
        <Link href="/caes" variant="subtle">
          Voltar
        </Link>
        <Link href="/caes" variant="link">
          Saber mais
        </Link>
      </>,
    );

    for (const name of ["Voltar", "Saber mais"]) {
      const link = screen.getByRole("link", { name });
      expect(link).toHaveClass("justify-start");
      expect(link).toHaveClass("min-h-0");
      expect(link).toHaveClass("text-left");
    }
    expect(screen.getByRole("link", { name: "Saber mais" })).toHaveClass("hover:text-clay-700");
  });

  it("keeps chip labels on a single line", () => {
    render(
      <Link href="/caes" variant="chip" active>
        Porte médio
      </Link>,
    );

    expect(screen.getByRole("link", { name: "Porte médio" })).toHaveClass("whitespace-nowrap");
  });

  it("keeps the small outline link compact without nowrap", () => {
    render(
      <Link href="/caes/bolinha" variant="outline" size="sm">
        Conhecer Bolinha
      </Link>,
    );

    const link = screen.getByRole("link", { name: "Conhecer Bolinha" });
    expect(link).toHaveClass("border-2");
    expect(link).toHaveClass("min-h-10");
    expect(link).toHaveClass("py-2");
    expect(link).toHaveClass("leading-tight");
    expect(link).not.toHaveClass("sm:whitespace-nowrap");
  });

  it("provides an xs compact size without responsive nowrap", () => {
    render(
      <Link href="/caes" variant="outline" size="xs">
        Conhecer
      </Link>,
    );

    const link = screen.getByRole("link", { name: "Conhecer" });
    expect(link).toHaveClass("h-7");
    expect(link).toHaveClass("px-2");
    expect(link).toHaveClass("text-[0.6rem]");
    expect(link).not.toHaveClass("min-h-10");
    expect(link).not.toHaveClass("sm:whitespace-nowrap");
  });

  it("supports wrap modes for long labels", () => {
    render(
      <>
        <Link href="/caes" variant="outline" wrap="breakWords">
          A
        </Link>
        <Link href="/caes" variant="outline" wrap="breakAll">
          B
        </Link>
      </>,
    );

    const breakWords = screen.getByRole("link", { name: "A" });
    expect(breakWords).toHaveClass("break-words");
    expect(breakWords).toHaveClass("min-w-0");
    const breakAll = screen.getByRole("link", { name: "B" });
    expect(breakAll).toHaveClass("break-all");
    expect(breakAll).toHaveClass("min-w-0");
  });

  it("passes ariaLabel to the anchor", () => {
    render(
      <Link href="/caes/bolinha" variant="outline" size="xs" ariaLabel="Conhecer Bolinha">
        Conhecer
      </Link>,
    );

    expect(screen.getByRole("link", { name: "Conhecer Bolinha" })).toHaveAttribute(
      "href",
      "/caes/bolinha",
    );
  });

  it("renders without a wrapper variant", () => {
    render(
      <Link href="/caes/bolinha" variant="outline" size="sm">
        Conhecer
      </Link>,
    );

    expect(screen.getByRole("link", { name: "Conhecer" })).toHaveClass("rounded-pill");
  });
});
