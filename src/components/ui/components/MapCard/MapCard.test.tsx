import "@testing-library/jest-dom/vitest";
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { MapCard } from "@/components/ui/components/MapCard/MapCard";
import { Link } from "@/components/ui/primitives/Link/Link";

describe("MapCard component", () => {
  it("renders the address, hours, map illustration and action", () => {
    const { container } = render(
      <MapCard
        address="Rua dos Bichos, 123 — São Paulo, SP"
        hours="Visitas com agendamento"
        action={<Link href="/mapa">Abrir mapa</Link>}
      />,
    );

    const address = screen.getByText("Rua dos Bichos, 123 — São Paulo, SP");
    const hours = screen.getByText("Visitas com agendamento");
    expect(address).toBeInTheDocument();
    expect(hours).toBeInTheDocument();
    expect(address.closest("a")).toBeNull();
    expect(hours.closest("a")).toBeNull();

    const map = container.querySelector("svg");
    expect(map).toHaveAttribute("aria-hidden", "true");
    expect(map).toHaveAttribute("viewBox", "0 0 400 300");
    expect(container.querySelector("iframe")).toBeNull();
    expect(container.querySelector("img")).toBeNull();

    expect(screen.getByRole("link", { name: "Abrir mapa" })).toHaveAttribute("href", "/mapa");
  });

  it("omits the action slot when no action is provided", () => {
    render(<MapCard address="Endereço" hours="Horários" />);

    expect(screen.queryByRole("link")).toBeNull();
    expect(screen.getByText("Endereço")).toBeInTheDocument();
    expect(screen.getByText("Horários")).toBeInTheDocument();
  });
});
