import "@testing-library/jest-dom/vitest";
import { act, fireEvent, render, screen, within } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { SiteHeaderNav } from "@/features/shell/components/SiteHeaderNav/SiteHeaderNav";
import { headerCta, primaryNav } from "@/features/shell/data/navigation/navigation";
import { siteBrand } from "@/features/shell/data/site/site";
import { usePathnameMock } from "@/test-utils/navigation-mock";

const headerProps = { brand: siteBrand, primaryNav, headerCta };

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
    expect(trigger).toHaveAttribute("aria-controls", "mobile-navigation");

    fireEvent.click(trigger);

    expect(trigger).toHaveAttribute("aria-expanded", "true");
    const panel = container.querySelector("#mobile-navigation") as HTMLElement;
    expect(panel).not.toBeNull();
    expect(header.contains(panel)).toBe(true);
    expect(container.querySelector("dialog")).toBeNull();
    expect(screen.queryByRole("dialog")).toBeNull();
    expect(screen.getByRole("button", { name: "Fechar menu" })).toHaveFocus();

    const mobileNav = screen.getByRole("navigation", { name: "Menu" });
    expect(within(mobileNav).getByRole("link", { name: "Início" })).toHaveAttribute(
      "aria-current",
      "page",
    );

    fireEvent.click(trigger);

    expect(trigger).toHaveAttribute("aria-expanded", "false");
    expect(container.querySelector("#mobile-navigation")).toBeNull();
  });

  it("closes the mobile panel with the close button and returns focus to the trigger", () => {
    const { container } = render(<SiteHeaderNav {...headerProps} />);

    const trigger = screen.getByRole("button", { name: "Abrir menu" });
    fireEvent.click(trigger);
    fireEvent.click(screen.getByRole("button", { name: "Fechar menu" }));

    expect(trigger).toHaveAttribute("aria-expanded", "false");
    expect(container.querySelector("#mobile-navigation")).toBeNull();
    expect(trigger).toHaveFocus();
  });

  it("closes the mobile panel on Escape and returns focus to the trigger", () => {
    const { container } = render(<SiteHeaderNav {...headerProps} />);

    const trigger = screen.getByRole("button", { name: "Abrir menu" });
    fireEvent.click(trigger);
    fireEvent.keyDown(screen.getByRole("button", { name: "Fechar menu" }), { key: "Escape" });

    expect(trigger).toHaveAttribute("aria-expanded", "false");
    expect(container.querySelector("#mobile-navigation")).toBeNull();
    expect(trigger).toHaveFocus();
  });

  it("closes the mobile panel after navigating through a link", () => {
    const { container } = render(<SiteHeaderNav {...headerProps} />);

    const trigger = screen.getByRole("button", { name: "Abrir menu" });
    fireEvent.click(trigger);
    const mobileNav = screen.getByRole("navigation", { name: "Menu" });
    fireEvent.click(within(mobileNav).getByRole("link", { name: "Cães" }));

    expect(trigger).toHaveAttribute("aria-expanded", "false");
    expect(container.querySelector("#mobile-navigation")).toBeNull();
    expect(trigger).toHaveFocus();
  });

  it("closes the mobile panel when the pathname changes", () => {
    const { container, rerender } = render(<SiteHeaderNav {...headerProps} />);

    const trigger = screen.getByRole("button", { name: "Abrir menu" });
    fireEvent.click(trigger);
    expect(trigger).toHaveAttribute("aria-expanded", "true");

    usePathnameMock.mockReturnValue("/caes");
    rerender(<SiteHeaderNav {...headerProps} />);

    expect(trigger).toHaveAttribute("aria-expanded", "false");
    expect(container.querySelector("#mobile-navigation")).toBeNull();
  });

  it("does not reopen the mobile panel when returning to the pathname where it was opened", () => {
    const { container, rerender } = render(<SiteHeaderNav {...headerProps} />);

    fireEvent.click(screen.getByRole("button", { name: "Abrir menu" }));
    expect(screen.getByRole("button", { name: "Abrir menu" })).toHaveAttribute(
      "aria-expanded",
      "true",
    );

    usePathnameMock.mockReturnValue("/caes");
    rerender(<SiteHeaderNav {...headerProps} />);
    usePathnameMock.mockReturnValue("/");
    rerender(<SiteHeaderNav {...headerProps} />);

    expect(screen.getByRole("button", { name: "Abrir menu" })).toHaveAttribute(
      "aria-expanded",
      "false",
    );
    expect(container.querySelector("#mobile-navigation")).toBeNull();
  });

  it("renders a transparent header at the top and switches to solid on scroll", () => {
    render(<SiteHeaderNav {...headerProps} />);

    const header = screen.getByRole("banner");
    expect(header).toHaveClass("bg-transparent");
    expect(header).toHaveClass("border-transparent");
    expect(header).toHaveClass("backdrop-blur-none");
    const brand = within(header).getByRole("link", { name: "Patas Amigas" });
    const nav = within(header).getByRole("navigation", { name: "Navegação principal" });
    const trigger = within(header).getByRole("button", { name: "Abrir menu" });
    expect(within(brand).getByText("Patas Amigas")).toHaveClass("text-cream");
    expect(within(nav).getByRole("link", { name: "Cães" })).toHaveClass("text-cream/80");
    expect(trigger).toHaveClass("text-cream");

    setScrollY(160);
    dispatchScroll();

    expect(header).toHaveClass("bg-cream/95");
    expect(header).toHaveClass("border-ink-100");
    expect(header).toHaveClass("backdrop-blur-sm");
    expect(header).not.toHaveClass("bg-transparent");
    expect(within(brand).getByText("Patas Amigas")).toHaveClass("text-ink-900");
    expect(within(nav).getByRole("link", { name: "Cães" })).toHaveClass("text-ink-700");
    expect(trigger).toHaveClass("text-ink-900");
  });

  it("keeps dark content colors on transparent routes without a hero image", () => {
    usePathnameMock.mockReturnValue("/caes/bolinha");
    render(<SiteHeaderNav {...headerProps} />);

    const header = screen.getByRole("banner");
    expect(header).toHaveClass("bg-transparent");
    expect(
      within(within(header).getByRole("link", { name: "Patas Amigas" })).getByText("Patas Amigas"),
    ).toHaveClass("text-ink-900");
    expect(within(header).getByRole("link", { name: "A ONG" })).toHaveClass("text-ink-700");
  });

  it("returns to transparent when scrolling back to the top", () => {
    render(<SiteHeaderNav {...headerProps} />);

    const header = screen.getByRole("banner");
    setScrollY(160);
    dispatchScroll();
    expect(header).toHaveClass("bg-cream/95");

    setScrollY(0);
    dispatchScroll();

    expect(header).toHaveClass("bg-transparent");
    expect(header).toHaveClass("border-transparent");
    expect(header).toHaveClass("backdrop-blur-none");
    expect(header).not.toHaveClass("bg-cream/95");
  });
});
