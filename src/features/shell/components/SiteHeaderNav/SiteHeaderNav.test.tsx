import "@testing-library/jest-dom/vitest";
import { act, fireEvent, render, screen, within } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { SiteHeaderNav } from "@/features/shell/components/SiteHeaderNav/SiteHeaderNav";
import { usePathnameMock } from "@/test-utils/navigation-mock";

const headerProps = {
  brand: { href: "/", label: "Patas Amigas" },
  primaryNav: [
    { href: "/", label: "Início" },
    { href: "/caes", label: "Cães" },
    { href: "/ong", label: "A ONG" },
    { href: "/adocao", label: "Como adotar" },
  ],
  headerCta: { href: "/caes", label: "Adotar agora" },
};

vi.mock("next/navigation", async () => await import("@/test-utils/navigation-mock"));

function setScrollY(value: number) {
  Object.defineProperty(window, "scrollY", {
    configurable: true,
    writable: true,
    value,
  });
}

function dispatchScroll() {
  act(() => {
    window.dispatchEvent(new Event("scroll"));
  });
}

beforeEach(() => {
  usePathnameMock.mockReset();
  usePathnameMock.mockReturnValue("/");
  setScrollY(0);
});

describe("SiteHeaderNav component", () => {
  it("renders brand, primary navigation and CTA", () => {
    render(<SiteHeaderNav {...headerProps} />);

    const header = screen.getByRole("banner");
    expect(within(header).getByRole("link", { name: "Patas Amigas" })).toHaveAttribute("href", "/");

    const nav = within(header).getByRole("navigation", { name: "Navegação principal" });
    expect(within(nav).getByRole("link", { name: "Início" })).toHaveAttribute("href", "/");
    expect(within(nav).getByRole("link", { name: "Cães" })).toHaveAttribute("href", "/caes");
    expect(within(nav).getByRole("link", { name: "A ONG" })).toHaveAttribute("href", "/ong");
    expect(within(nav).getByRole("link", { name: "Como adotar" })).toHaveAttribute(
      "href",
      "/adocao",
    );
    expect(within(header).getByRole("link", { name: "Adotar agora" })).toHaveAttribute(
      "href",
      "/caes",
    );
  });

  it.each([
    ["/", "Início"],
    ["/caes", "Cães"],
    ["/caes/bolinha", "Cães"],
    ["/ong", "A ONG"],
    ["/adocao", "Como adotar"],
  ])("marks the active link on %s", (pathname, activeLabel) => {
    usePathnameMock.mockReturnValue(pathname);
    render(<SiteHeaderNav {...headerProps} />);

    const nav = screen.getByRole("navigation", { name: "Navegação principal" });
    ["Início", "Cães", "A ONG", "Como adotar"].forEach((label) => {
      const link = within(nav).getByRole("link", { name: label });
      if (label === activeLabel) {
        expect(link).toHaveAttribute("aria-current", "page");
      } else {
        expect(link).not.toHaveAttribute("aria-current");
      }
    });
  });

  it("toggles the non-modal panel under the header and focuses its close button", () => {
    const { container } = render(<SiteHeaderNav {...headerProps} />);

    const header = screen.getByRole("banner");
    const trigger = within(header).getByRole("button", { name: "Abrir menu" });
    expect(trigger).toHaveAttribute("aria-expanded", "false");
    expect(screen.queryByRole("navigation", { name: "Navegação móvel" })).not.toBeInTheDocument();

    act(() => {
      trigger.focus();
      fireEvent.click(trigger);
    });
    expect(within(header).getByRole("button", { name: "Fechar menu" })).toHaveAttribute(
      "aria-expanded",
      "true",
    );

    const close = within(header).getByRole("button", { name: "Fechar menu" });
    expect(close).toHaveFocus();
    const mobileNav = screen.getByRole("navigation", { name: "Navegação móvel" });
    expect(mobileNav).toBeInTheDocument();
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    expect(container.querySelector("body")).toBeNull();
    expect(container.querySelector('[aria-hidden="true"]')).toBeNull();

    const links = within(mobileNav).getAllByRole("link").map((link) => link.textContent);
    expect(links).toEqual(["Início", "Cães", "A ONG", "Como adotar"]);

    const ctas = within(header)
      .getAllByRole("link", { name: "Adotar agora" })
      .map((link) => link.getAttribute("href"));
    expect(ctas).toEqual(["/caes", "/caes"]);
  });

  it("closes on Escape and returns focus to the trigger", () => {
    render(<SiteHeaderNav {...headerProps} />);

    const header = screen.getByRole("banner");
    const trigger = within(header).getByRole("button", { name: "Abrir menu" });

    act(() => {
      trigger.focus();
      fireEvent.click(trigger);
    });
    expect(screen.getByRole("navigation", { name: "Navegação móvel" })).toBeInTheDocument();
    fireEvent.keyDown(document, { key: "Escape" });

    expect(screen.queryByRole("navigation", { name: "Navegação móvel" })).not.toBeInTheDocument();
    expect(trigger).toHaveFocus();
  });

  it("closes when a mobile navigation link is clicked", () => {
    render(<SiteHeaderNav {...headerProps} />);

    const header = screen.getByRole("banner");
    const trigger = within(header).getByRole("button", { name: "Abrir menu" });
    act(() => {
      fireEvent.click(trigger);
    });

    const mobileNav = screen.getByRole("navigation", { name: "Navegação móvel" });
    act(() => {
      fireEvent.click(within(mobileNav).getByRole("link", { name: "Cães" }));
    });

    expect(screen.queryByRole("navigation", { name: "Navegação móvel" })).not.toBeInTheDocument();
  });

  it("starts transparent on hero routes and becomes solid after scroll threshold", () => {
    const { container } = render(<SiteHeaderNav {...headerProps} />);

    const header = container.querySelector("header");
    expect(header?.className).toContain("bg-transparent");
    expect(header?.className).not.toContain("shadow-soft");
    expect(header?.className).not.toContain("fixed");

    setScrollY(25);
    dispatchScroll();
    expect(header?.className).toContain("bg-paper/95");
    expect(header?.className).toContain("shadow-soft");
  });

  it("uses solid tone on non-hero routes", () => {
    usePathnameMock.mockReturnValue("/privacidade");
    const { container } = render(<SiteHeaderNav {...headerProps} />);

    const header = container.querySelector("header");
    expect(header?.className).toContain("bg-paper/95");
  });
});
