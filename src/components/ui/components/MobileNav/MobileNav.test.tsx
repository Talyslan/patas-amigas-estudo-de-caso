import "@testing-library/jest-dom/vitest";
import { fireEvent, render, screen, within } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { MobileNav } from "@/components/ui/components/MobileNav/MobileNav";
import type { NavLink } from "@/types/navigation";

const links: NavLink[] = [
  { href: "/", label: "Início" },
  { href: "/caes", label: "Cães" },
  { href: "/ong", label: "A ONG" },
  { href: "/adocao", label: "Como adotar" },
];

const renderMobileNav = (props: Partial<Parameters<typeof MobileNav>[0]> = {}) =>
  render(
    <MobileNav
      open
      links={links}
      activeHref="/caes"
      cta={{ href: "/caes", label: "Adotar agora" }}
      title="Menu"
      closeLabel="Fechar menu"
      id="mobile-navigation"
      onClose={vi.fn()}
      {...props}
    />,
  );

describe("MobileNav component", () => {
  it("renders nothing when closed", () => {
    const { container } = renderMobileNav({
      open: false,
      onClose: vi.fn(),
    });

    expect(container.firstChild).toBeNull();
    expect(screen.queryByRole("navigation")).toBeNull();
  });

  it("renders a non-modal panel with id, links, CTA and focused close button", () => {
    const { container } = renderMobileNav();

    const panel = container.querySelector("#mobile-navigation") as HTMLElement;
    expect(panel).not.toBeNull();
    expect(container.querySelector("dialog")).toBeNull();
    expect(screen.queryByRole("dialog")).toBeNull();

    const closeButton = screen.getByRole("button", { name: "Fechar menu" });
    expect(closeButton).toHaveFocus();

    const nav = screen.getByRole("navigation", { name: "Menu" });
    expect(within(nav).getByRole("link", { name: "Cães" })).toHaveAttribute("aria-current", "page");
    expect(within(nav).getByRole("link", { name: "Início" })).toHaveAttribute("href", "/");
    expect(within(nav).getByRole("link", { name: "Como adotar" })).toHaveAttribute(
      "href",
      "/adocao",
    );
    expect(screen.getByRole("link", { name: "Adotar agora" })).toHaveAttribute("href", "/caes");
  });

  it("closes through the close button", () => {
    const onClose = vi.fn();
    renderMobileNav({ onClose });

    fireEvent.click(screen.getByRole("button", { name: "Fechar menu" }));

    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it("closes on Escape", () => {
    const onClose = vi.fn();
    const { container } = renderMobileNav({ onClose });

    fireEvent.keyDown(container.querySelector("#mobile-navigation") as HTMLElement, {
      key: "Escape",
    });

    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it("closes and notifies navigation when a link is clicked", () => {
    const onClose = vi.fn();
    const onNavigate = vi.fn();
    renderMobileNav({ onClose, onNavigate });

    fireEvent.click(screen.getByRole("link", { name: "Cães" }));

    expect(onNavigate).toHaveBeenCalledTimes(1);
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it("closes and notifies navigation when the CTA is clicked", () => {
    const onClose = vi.fn();
    const onNavigate = vi.fn();
    renderMobileNav({ onClose, onNavigate });

    fireEvent.click(screen.getByRole("link", { name: "Adotar agora" }));

    expect(onNavigate).toHaveBeenCalledTimes(1);
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it("uses the default close label when none is provided", () => {
    renderMobileNav({ closeLabel: undefined });

    expect(screen.getByRole("button", { name: "Fechar menu" })).toBeInTheDocument();
  });

  it("renders the supplied close icon inside the close button", () => {
    renderMobileNav({ closeIcon: "×" });

    expect(screen.getByRole("button", { name: "Fechar menu" })).toHaveTextContent("×");
  });
});
