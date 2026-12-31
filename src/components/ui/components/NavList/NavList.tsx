import type { NavLink } from "@/types/navigation";
import { Link } from "@/components/ui/primitives/Link/Link";
import { Nav } from "@/components/ui/primitives/Nav";
import { Stack } from "@/components/ui/primitives/Stack";

type NavListProps = {
  links: NavLink[];
  ariaLabel: string;
  orientation?: "row" | "column";
  variant?: "nav" | "subtle";
  tone?: "light" | "dark";
  activeHref?: string;
  onNavigate?: () => void;
};

function isActiveLink(href: string, activeHref?: string) {
  if (!activeHref) return false;
  if (href === "/") return activeHref === "/";
  return activeHref === href || activeHref.startsWith(`${href}/`);
}

export function NavList({
  links,
  ariaLabel,
  orientation = "row",
  variant = "nav",
  tone = "light",
  activeHref,
  onNavigate,
}: NavListProps) {
  const isRow = orientation === "row";
  return (
    <Nav ariaLabel={ariaLabel}>
      <Stack
        direction={isRow ? "row" : "column"}
        gap={isRow ? "sm" : "xs"}
        align={isRow ? "center" : "start"}
        wrap={isRow}
      >
        {links.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            variant={variant}
            tone={tone}
            size={isRow ? "sm" : "md"}
            active={isActiveLink(link.href, activeHref)}
            onClick={onNavigate}
          >
            {link.label}
          </Link>
        ))}
      </Stack>
    </Nav>
  );
}
