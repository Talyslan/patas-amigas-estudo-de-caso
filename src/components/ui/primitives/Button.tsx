import type { ButtonHTMLAttributes, ReactNode, Ref } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/components/ui/primitives/cn";

const buttonVariants = cva(
  "cursor-pointer inline-flex items-center justify-center gap-2 text-center rounded-pill font-sans font-bold uppercase tracking-wide transition-[color,background-color,border-color,scale] duration-300 ease-out hover:scale-[1.03] active:scale-[0.97] motion-reduce:transition-none motion-reduce:hover:scale-100 motion-reduce:active:scale-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-clay-500 disabled:cursor-not-allowed disabled:opacity-50",
  {
    variants: {
      variant: {
        primary: "bg-clay-600 text-cream hover:bg-clay-700",
        secondary: "bg-ink-900 text-cream hover:bg-ink-800",
        outline:
          "border-2 border-ink-900 text-ink-900 hover:border-clay-600 hover:bg-clay-600 hover:text-cream",
        ghost: "text-ink-900 hover:bg-ink-100",
        inverse: "bg-cream text-ink-900 hover:bg-sand-100",
        overlay: "bg-cream/95 text-ink-900 hover:bg-cream",
      },
      size: {
        xs: "h-7 px-2 text-[0.6rem] leading-tight",
        sm: "min-h-10 px-4 py-2 text-xs leading-tight",
        md: "min-h-11 px-6 py-2.5 text-sm leading-tight",
        lg: "min-h-14 px-8 py-3 text-base leading-tight",
        icon: "h-11 w-11 p-0 text-base",
      },
      fullWidth: {
        true: "w-full",
        false: "",
      },
      tone: {
        light: "",
        dark: "",
      },
    },
    compoundVariants: [
      { variant: "primary", size: "md", className: "sm:whitespace-nowrap" },
      { variant: "primary", size: "lg", className: "sm:whitespace-nowrap" },
      { variant: "outline", size: "md", className: "sm:whitespace-nowrap" },
      { variant: "outline", size: "lg", className: "sm:whitespace-nowrap" },
      { variant: "ghost", tone: "dark", className: "text-cream hover:bg-cream/10" },
    ],
    defaultVariants: {
      variant: "primary",
      size: "md",
      fullWidth: false,
      tone: "light",
    },
  },
);

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> &
  VariantProps<typeof buttonVariants> & {
    children: ReactNode;
    ref?: Ref<HTMLButtonElement>;
  };

export function Button({
  children,
  variant,
  size,
  fullWidth,
  tone,
  className,
  type = "button",
  ref,
  ...rest
}: ButtonProps) {
  return (
    <button
      ref={ref}
      type={type}
      className={cn(buttonVariants({ variant, size, fullWidth, tone }), className)}
      {...rest}
    >
      {children}
    </button>
  );
}
