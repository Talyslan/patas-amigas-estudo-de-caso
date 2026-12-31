import type { AnchorHTMLAttributes, ReactNode } from "react";
import NextLink from "next/link";
import { cn } from "@/components/ui/primitives/cn";
import { linkVariants, type LinkStyleProps } from "@/components/ui/primitives/link-styles";

type LinkProps = Omit<
  AnchorHTMLAttributes<HTMLAnchorElement>,
  "href" | "className" | "style" | "children"
> &
  LinkStyleProps & {
    href: string;
    activeToken?: "page" | "true";
    prefetch?: boolean;
    scroll?: boolean;
    ariaLabel?: string;
    children: ReactNode;
  };

export function Link({
  href,
  variant,
  size,
  tone,
  fullWidth,
  active,
  activeToken,
  wrap,
  prefetch,
  scroll,
  ariaLabel,
  children,
  ...rest
}: LinkProps) {
  return (
    <NextLink
      href={href}
      prefetch={prefetch}
      scroll={scroll}
      aria-label={ariaLabel}
      aria-current={active ? (activeToken ?? "page") : undefined}
      className={cn(linkVariants({ variant, size, tone, fullWidth, active, wrap }))}
      {...rest}
    >
      {children}
    </NextLink>
  );
}
