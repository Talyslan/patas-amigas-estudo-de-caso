import type { NavGroup, NavLink } from "@/types/navigation";

export const primaryNav: NavLink[] = [
  { href: "/", label: "Início" },
  { href: "/caes", label: "Cães" },
  { href: "/ong", label: "A ONG" },
  { href: "/adocao", label: "Como adotar" },
];

export const headerCta: NavLink = { href: "/caes", label: "Adotar agora" };

export const footerNavGroup: NavGroup = {
  title: "Explorar",
  links: primaryNav,
};
