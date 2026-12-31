import "@testing-library/jest-dom/vitest";
import { fireEvent, render, screen, within } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { NavList } from "@/components/ui/components/NavList/NavList";
import type { NavLink } from "@/types/navigation";

const links: NavLink[] = [
  { href: "/", label: "Início" },
  { href: "/caes", label: "Cães" },
  { href: "/ong", label: "A ONG" },
  { href: "/adocao", label: "Como adotar" },
];

describe("NavList component", () => {
  it("renders links with labels and hrefs inside a named navigation", () => {
    render(<NavList links={links} ariaLabel="Navegação principal" />);

    const nav = screen.getByRole("navigation", { name: "Navegação principal" });
    expect(nav).toHaveAttribute("aria-label", "Navegação principal");
    expect(document.querySelectorAll("nav")).toHaveLength(1);

    links.forEach((link) => {
      expect(within(nav).getByRole("link", { name: link.label })).toHaveAttribute(
        "href",
        link.href,
      );
    });
  });

  it("marks the root link active only on the exact root path", () => {
    const { unmount } = render(
      <NavList links={links} ariaLabel="Navegação principal" activeHref="/" />,
    );

    expect(screen.getByRole("link", { name: "Início" })).toHaveAttribute("aria-current", "page");
    expect(screen.getByRole("link", { name: "Cães" })).not.toHaveAttribute("aria-current");

    unmount();

    render(<NavList links={links} ariaLabel="Navegação principal" activeHref="/caes" />);

    expect(screen.getByRole("link", { name: "Início" })).not.toHaveAttribute("aria-current");
    expect(screen.getByRole("link", { name: "Cães" })).toHaveAttribute("aria-current", "page");
  });

  it("marks nested routes active by prefix", () => {
    render(<NavList links={links} ariaLabel="Navegação principal" activeHref="/caes/bolinha" />);

    expect(screen.getByRole("link", { name: "Cães" })).toHaveAttribute("aria-current", "page");
    expect(screen.getByRole("link", { name: "Início" })).not.toHaveAttribute("aria-current");
    expect(screen.getByRole("link", { name: "A ONG" })).not.toHaveAttribute("aria-current");
  });

  it("calls onNavigate when a link is clicked", () => {
    const onNavigate = vi.fn();
    render(<NavList links={links} ariaLabel="Navegação principal" onNavigate={onNavigate} />);

    fireEvent.click(screen.getByRole("link", { name: "Cães" }));

    expect(onNavigate).toHaveBeenCalledTimes(1);
  });

  it("keeps rendering with column orientation and dark tone", () => {
    render(
      <NavList
        links={links}
        ariaLabel="Navegação do rodapé"
        orientation="column"
        variant="subtle"
        tone="dark"
      />,
    );

    const nav = screen.getByRole("navigation", { name: "Navegação do rodapé" });
    expect(within(nav).getAllByRole("link")).toHaveLength(4);
    expect(within(nav).getByRole("link", { name: "Como adotar" })).toHaveAttribute(
      "href",
      "/adocao",
    );
  });
});
