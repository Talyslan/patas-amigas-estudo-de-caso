import NextImage from "next/image";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/components/ui/primitives/cn";
import { withBasePath } from "@/lib/asset-path/asset-path";

const imageVariants = cva("h-full w-full", {
  variants: {
    aspect: {
      square: "aspect-square",
      portrait: "aspect-[4/5]",
      landscape: "aspect-[4/3]",
      wide: "aspect-video",
      auto: "",
    },
    rounded: {
      none: "",
      card: "rounded-card",
      full: "rounded-full",
    },
    fit: {
      cover: "object-cover",
      contain: "object-contain",
    },
  },
  defaultVariants: {
    aspect: "portrait",
    rounded: "card",
    fit: "cover",
  },
});

type ImageProps = VariantProps<typeof imageVariants> & {
  src: string;
  alt: string;
  width: number;
  height: number;
  sizes?: string;
  eager?: boolean;
  fill?: boolean;
};

export function Image({
  src,
  alt,
  width,
  height,
  sizes,
  eager = false,
  fill = false,
  aspect,
  rounded,
  fit,
}: ImageProps) {
  return (
    <NextImage
      src={withBasePath(src)}
      alt={alt}
      {...(fill ? { fill: true } : { width, height })}
      sizes={sizes}
      loading={eager ? "eager" : "lazy"}
      className={cn(imageVariants({ aspect, rounded, fit }))}
    />
  );
}
