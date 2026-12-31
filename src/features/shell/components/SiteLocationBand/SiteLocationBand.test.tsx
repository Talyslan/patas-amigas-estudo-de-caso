import "@testing-library/jest-dom/vitest";
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { SiteLocationBand } from "@/features/shell/components/SiteLocationBand/SiteLocationBand";
import { siteContact } from "@/config/contact/contact";

describe("SiteLocationBand component", () => {
  it("renders the location heading, address, hours and decorative map canvas", () => {
    const { container } = render(<SiteLocationBand contact={siteContact} />);

    expect(screen.getByRole("heading", { level: 2, name: "Onde estamos" })).toBeInTheDocument();
    expect(screen.getByText(siteContact.address)).toBeInTheDocument();
    expect(screen.getByText(siteContact.hours)).toBeInTheDocument();

    const map = container.querySelector('svg[viewBox="0 0 400 300"]');
    expect(map).not.toBeNull();
    expect(map).toHaveAttribute("aria-hidden", "true");
    expect(map?.parentElement).toHaveAttribute("aria-hidden", "true");
    expect(container.querySelector("iframe")).toBeNull();
    expect(container.querySelector("img")).toBeNull();
    expect(container.querySelector("object")).toBeNull();
    expect(container.querySelector("embed")).toBeNull();
  });

  it("links to Google Maps in a new tab with secure attributes", () => {
    render(<SiteLocationBand contact={siteContact} />);

    const link = screen.getByRole("link", {
      name: "Abrir no Google Maps (abre em nova aba)",
    });
    expect(link).toHaveAttribute("href", siteContact.mapsUrl);
    expect(link).toHaveAttribute("target", "_blank");
    expect(link).toHaveAttribute("rel", "noopener noreferrer");
    expect(screen.getByText("Abrir no Google Maps")).toBeInTheDocument();
    expect(link.querySelector("svg")).toHaveAttribute("aria-hidden", "true");
  });
});
