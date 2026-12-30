import { cva, type VariantProps } from "class-variance-authority";

export const linkVariants = cva(
  "cursor-pointer inline-flex items-center justify-center gap-2 text-center font-sans font-bold uppercase tracking-wide transition-colors duration-300 ease-out motion-reduce:transition-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-clay-500 disabled:cursor-not-allowed disabled:opacity-50",
  {
    variants: {
      variant: {
        primary: "rounded-pill bg-clay-600 text-cream hover:bg-clay-700",
        outline:
          "rounded-pill border-2 border-ink-900 text-ink-900 hover:border-clay-600 hover:bg-clay-600 hover:text-cream",
        ghost: "rounded-pill text-ink-900 hover:bg-ink-100",
        nav: "rounded-pill text-ink-700 hover:text-clay-600",
        subtle: "font-semibold normal-case text-ink-700 hover:text-clay-600",
        link: "font-semibold normal-case text-clay-600 underline underline-offset-4 hover:text-clay-700",
        chip: "whitespace-nowrap rounded-pill border border-ink-200 bg-cream text-ink-700 hover:border-clay-400 hover:text-clay-600",
        icon: "rounded-full text-ink-900 hover:bg-ink-100",
      },
      size: {
        xs: "h-7 px-2 text-[0.6rem] leading-tight",
        sm: "min-h-10 px-4 py-2 text-xs leading-tight",
        md: "min-h-11 px-6 py-2.5 text-sm leading-tight",
        lg: "min-h-14 px-8 py-3 text-base leading-tight",
        icon: "h-11 w-11 p-0 text-base",
      },
      tone: {
        light: "",
        dark: "",
      },
      wrap: {
        normal: "",
        breakWords: "min-w-0 break-words",
        breakAll: "min-w-0 break-all",
      },
      fullWidth: {
        true: "w-full",
        false: "",
      },
      active: {
        true: "",
        false: "",
      },
    },
    compoundVariants: [
      { variant: "link", className: "min-h-0 h-auto justify-start px-0 py-0 text-left" },
      { variant: "subtle", className: "min-h-0 h-auto justify-start px-0 py-0 text-left" },
      { variant: "primary", size: "md", className: "sm:whitespace-nowrap" },
      { variant: "primary", size: "lg", className: "sm:whitespace-nowrap" },
      { variant: "outline", size: "md", className: "sm:whitespace-nowrap" },
      { variant: "outline", size: "lg", className: "sm:whitespace-nowrap" },
      { variant: "nav", active: true, className: "text-clay-600" },
      {
        variant: "chip",
        active: true,
        className: "border-clay-600 bg-clay-600 text-cream hover:bg-clay-700 hover:text-cream",
      },
      {
        variant: "outline",
        tone: "dark",
        className: "border-cream text-cream hover:border-cream hover:bg-cream hover:text-ink-900",
      },
      { variant: "ghost", tone: "dark", className: "text-cream hover:bg-cream/10" },
      {
        variant: "nav",
        tone: "dark",
        className: "text-cream/80 hover:text-cream",
      },
      {
        variant: "nav",
        tone: "dark",
        active: true,
        className: "text-clay-200",
      },
      { variant: "subtle", tone: "dark", className: "text-cream/70 hover:text-cream" },
      { variant: "link", tone: "dark", className: "text-cream hover:text-clay-200" },
      {
        variant: "chip",
        tone: "dark",
        className:
          "border-cream/25 bg-transparent text-cream hover:border-cream/60 hover:text-cream",
      },
      {
        variant: "chip",
        tone: "dark",
        active: true,
        className:
          "border-clay-400 bg-clay-600 text-cream hover:border-clay-400 hover:bg-clay-700 hover:text-cream",
      },
      { variant: "icon", tone: "dark", className: "text-cream hover:bg-cream/10" },
    ],
    defaultVariants: {
      variant: "primary",
      size: "md",
      tone: "light",
      fullWidth: false,
      active: false,
      wrap: "normal",
    },
  },
);

export type LinkStyleProps = VariantProps<typeof linkVariants>;
