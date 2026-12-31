import "@testing-library/jest-dom/vitest";
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { SocialLinks } from "@/components/ui/components/SocialLinks/SocialLinks";

const links = [
  {
    label: "Instagram",
    href: "https://instagram.com/patasamigas",
    handle: "@patasamigas",
    icon: "IG",
  },
];

describe("SocialLinks component", () => {
  it("renders dark-tone icons with a light tone and keeps them decorative", () => {
    render(<SocialLinks links={links} ariaLabel="Redes sociais" tone="dark" />);

    const iconWrapper = screen.getByText("IG");
    expect(iconWrapper).toHaveClass("text-clay-200");
    expect(iconWrapper).toHaveAttribute("aria-hidden", "true");
  });

  it("keeps light-tone icons with the default ink tone", () => {
    render(<SocialLinks links={links} ariaLabel="Redes sociais" />);

    expect(screen.getByText("IG")).toHaveClass("text-ink-900");
  });

  it("lets the handle wrap inside narrow footer columns", () => {
    render(<SocialLinks links={links} ariaLabel="Redes sociais" tone="dark" />);

    const handle = screen.getByText("@patasamigas");
    expect(handle).toHaveClass("break-words");
    expect(handle).toHaveClass("min-w-0");
    expect(screen.getByRole("link", { name: /Instagram/ })).toHaveAttribute(
      "aria-label",
      "Instagram (@patasamigas) (abre em nova aba)",
    );
  });
});
