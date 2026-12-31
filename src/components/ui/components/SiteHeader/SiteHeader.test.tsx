import "@testing-library/jest-dom/vitest";
import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { SiteHeader } from "@/components/ui/components/SiteHeader/SiteHeader";
import { Button } from "@/components/ui/primitives/Button/Button";
import { Text } from "@/components/ui/primitives/Text";
import type { NavLink } from "@/types/navigation";

const links: NavLink[] = [
  { href: "/", label: "Início" },
  { href: "/caes", label: "Cães" },
  { href: "/ong", label: "A ONG" },
  { href: "/adocao", label: "Como adotar" },
];

describe("SiteHeader component", () => {
  it("renders brand, primary navigation, CTA, trigger and forwarded panel", () => {
    render(
      <SiteHeader
        brand={{ href: "/", label: "Patas Amigas" }}
        brandIcon={
          <Text as="span" ariaHidden>
            P
          </Text>
        }
        links={links}
        activeHref="/caes"
        cta={{ href: "/caes", label: "Adotar agora" }}
        menuTrigger={<Button>Abrir menu</Button>}
        panel={<Text>Painel mobile</Text>}
      />,
    );

    const header = screen.getByRole("banner");
    expect(within(header).getByRole("link", { name: "Patas Amigas" })).toHaveAttribute("href", "/");
    expect(within(header).getByText("P")).toHaveAttribute("aria-hidden", "true");

    const nav = within(header).getByRole("navigation", { name: "Navegação principal" });
    expect(within(nav).getByRole("link", { name: "Cães" })).toHaveAttribute("aria-current", "page");
    expect(within(nav).getByRole("link", { name: "A ONG" })).toHaveAttribute("href", "/ong");
    expect(within(header).getByRole("link", { name: "Adotar agora" })).toHaveAttribute(
      "href",
      "/caes",
    );
    expect(within(header).getByRole("button", { name: "Abrir menu" })).toBeInTheDocument();
    expect(within(header).getByText("Painel mobile")).toBeInTheDocument();
  });

  it("forwards the default solid surface to the banner", () => {
    render(
      <SiteHeader
        brand={{ href: "/", label: "Patas Amigas" }}
        links={links}
        cta={{ href: "/caes", label: "Adotar agora" }}
      />,
    );

    const header = screen.getByRole("banner");
    expect(header).toHaveClass("bg-cream/95");
    expect(header).toHaveClass("border-ink-100");
    expect(header).toHaveClass("backdrop-blur-sm");
  });

  it("forwards the transparent surface and keeps brand, nav, CTA, trigger and panel", () => {
    render(
      <SiteHeader
        surface="transparent"
        brand={{ href: "/", label: "Patas Amigas" }}
        links={links}
        activeHref="/caes"
        cta={{ href: "/caes", label: "Adotar agora" }}
        menuTrigger={<Button>Abrir menu</Button>}
        panel={<Text>Painel mobile</Text>}
      />,
    );

    const header = screen.getByRole("banner");
    expect(header).toHaveClass("bg-transparent");
    expect(header).toHaveClass("border-transparent");
    expect(header).toHaveClass("backdrop-blur-none");
    expect(header).not.toHaveClass("bg-cream/95");
    expect(within(header).getByRole("link", { name: "Patas Amigas" })).toHaveAttribute("href", "/");
    expect(
      within(header).getByRole("navigation", { name: "Navegação principal" }),
    ).toBeInTheDocument();
    expect(within(header).getByRole("link", { name: "Adotar agora" })).toHaveAttribute(
      "href",
      "/caes",
    );
    expect(within(header).getByRole("button", { name: "Abrir menu" })).toBeInTheDocument();
    expect(within(header).getByText("Painel mobile")).toBeInTheDocument();
  });

  it("applies the dark content tone to brand and navigation over media", () => {
    render(
      <SiteHeader
        surface="transparent"
        tone="dark"
        brand={{ href: "/", label: "Patas Amigas" }}
        links={links}
        cta={{ href: "/caes", label: "Adotar agora" }}
      />,
    );

    const header = screen.getByRole("banner");
    const brand = within(header).getByRole("link", { name: "Patas Amigas" });
    expect(within(brand).getByText("Patas Amigas")).toHaveClass("text-cream");
    const nav = within(header).getByRole("navigation", { name: "Navegação principal" });
    expect(within(nav).getByRole("link", { name: "Cães" })).toHaveClass("text-cream/80");
  });

  it("omits the panel and trigger when not provided", () => {
    render(
      <SiteHeader
        brand={{ href: "/", label: "Patas Amigas" }}
        links={links}
        cta={{ href: "/caes", label: "Adotar agora" }}
      />,
    );

    const header = screen.getByRole("banner");
    expect(within(header).queryByRole("button")).toBeNull();
    expect(
      within(header).getByRole("navigation", { name: "Navegação principal" }),
    ).toBeInTheDocument();
  });
});
