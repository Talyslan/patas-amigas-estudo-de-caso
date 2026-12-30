import type { AnchorHTMLAttributes, ReactNode } from "react";
import { cn } from "@/components/ui/primitives/cn";
import { linkVariants, type LinkStyleProps } from "@/components/ui/primitives/link-styles";

type AnchorProps = Omit<
  AnchorHTMLAttributes<HTMLAnchorElement>,
  "href" | "className" | "style" | "children"
> &
  LinkStyleProps & {
    href: string;
    external?: boolean;
    ariaLabel?: string;
    children: ReactNode;
  };

export function Anchor({
  href,
  variant = "link",
  size,
  tone,
  fullWidth,
  active,
  wrap,
  external = false,
  ariaLabel,
  target,
  rel,
  children,
  ...rest
}: AnchorProps) {
  return (
    <a
      href={href}
      aria-label={ariaLabel}
      target={external ? "_blank" : target}
      rel={external ? "noopener noreferrer" : rel}
      className={cn(linkVariants({ variant, size, tone, fullWidth, active, wrap }))}
      {...rest}
    >
      {children}
    </a>
  );
}
