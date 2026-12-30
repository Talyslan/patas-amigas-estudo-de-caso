"use client";

import { useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { List, PawPrint, X } from "@phosphor-icons/react";
import { MobileNav } from "@/components/ui/components/MobileNav";
import { SiteHeader } from "@/components/ui/components/SiteHeader";
import { Button } from "@/components/ui/primitives/Button";
import { Stack } from "@/components/ui/primitives/Stack";
import { headerCta, primaryNav } from "@/features/shell/data/navigation";
import { siteBrand } from "@/features/shell/data/site";
import { useScrolledPastTop } from "@/features/shell/hooks/useScrolledPastTop";

const mobileMenuId = "mobile-navigation";

const headerOverHeroRoutes = new Set(["/", "/caes", "/ong", "/adocao"]);

function headerTone(pathname: string | null, scrolled: boolean): "light" | "dark" {
  if (scrolled || !pathname || !headerOverHeroRoutes.has(pathname)) {
    return "light";
  }
  return "dark";
}

type MenuState = {
  open: boolean;
  pathname: string;
};

export function SiteHeaderNav() {
  const pathname = usePathname();
  const scrolled = useScrolledPastTop();
  const tone = headerTone(pathname, scrolled);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const [menuState, setMenuState] = useState<MenuState>({ open: false, pathname });
  if (menuState.pathname !== pathname) {
    setMenuState({ open: false, pathname });
  }
  const menuOpen = menuState.pathname === pathname && menuState.open;

  const handleToggle = () => {
    setMenuState({ open: !menuOpen, pathname });
  };

  const handleClose = () => {
    setMenuState({ open: false, pathname });
    triggerRef.current?.focus();
  };

  const handleNavigate = () => {
    setMenuState({ open: false, pathname });
  };

  return (
    <SiteHeader
      surface={scrolled ? "solid" : "transparent"}
      tone={tone}
      brand={siteBrand}
      brandIcon={<PawPrint size={24} weight="fill" aria-hidden="true" />}
      links={primaryNav}
      activeHref={pathname}
      cta={headerCta}
      menuTrigger={
        <Stack hideOnDesktop>
          <Button
            ref={triggerRef}
            size="icon"
            variant="ghost"
            tone={tone}
            aria-label="Abrir menu"
            aria-expanded={menuOpen}
            aria-controls={mobileMenuId}
            onClick={handleToggle}
          >
            <List size={24} aria-hidden="true" />
          </Button>
        </Stack>
      }
      panel={
        <MobileNav
          id={mobileMenuId}
          open={menuOpen}
          links={primaryNav}
          activeHref={pathname}
          cta={headerCta}
          title="Menu"
          closeLabel="Fechar menu"
          closeIcon={<X size={24} aria-hidden="true" />}
          onClose={handleClose}
          onNavigate={handleNavigate}
        />
      }
    />
  );
}
