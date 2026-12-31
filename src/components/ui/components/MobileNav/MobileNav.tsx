import type { KeyboardEvent, ReactNode } from "react";
import type { NavLink } from "@/types/navigation";
import { Button } from "@/components/ui/primitives/Button/Button";
import { Link } from "@/components/ui/primitives/Link/Link";
import { Paper } from "@/components/ui/primitives/Paper/Paper";
import { Stack } from "@/components/ui/primitives/Stack";
import { NavList } from "@/components/ui/components/NavList/NavList";

type MobileNavProps = {
  open: boolean;
  links: NavLink[];
  activeHref?: string;
  cta: NavLink;
  title: string;
  closeLabel?: string;
  closeIcon?: ReactNode;
  onClose: () => void;
  onNavigate?: () => void;
  id?: string;
};

export function MobileNav({
  open,
  links,
  activeHref,
  cta,
  title,
  closeLabel = "Fechar menu",
  closeIcon,
  onClose,
  onNavigate,
  id,
}: MobileNavProps) {
  if (!open) return null;

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "Escape") {
      onClose();
    }
  };

  const handleNavigate = () => {
    onNavigate?.();
    onClose();
  };

  return (
    <Stack id={id} hideOnDesktop padding="sm" onKeyDown={handleKeyDown}>
      <Paper tone="default" padding="md">
        <Stack gap="lg">
          <Stack direction="row" justify="end" align="center">
            <Button
              type="button"
              variant="ghost"
              size="icon"
              aria-label={closeLabel}
              autoFocus
              onClick={onClose}
            >
              {closeIcon}
            </Button>
          </Stack>
          <NavList
            links={links}
            ariaLabel={title}
            orientation="column"
            variant="nav"
            activeHref={activeHref}
            onNavigate={handleNavigate}
          />
          <Link href={cta.href} variant="primary" fullWidth onClick={handleNavigate}>
            {cta.label}
          </Link>
        </Stack>
      </Paper>
    </Stack>
  );
}
