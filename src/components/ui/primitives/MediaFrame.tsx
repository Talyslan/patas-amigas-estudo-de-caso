import type { ReactNode } from "react";
import { cn } from "@/components/ui/primitives/cn";
import { Image } from "@/components/ui/primitives/Image";
import type { LocalImage } from "@/types/media";

type OverlayTone = "none" | "soft" | "strong" | "card";

type MediaFrameProps = {
  image: LocalImage;
  ratio?: "portrait" | "landscape" | "fiveFour" | "square" | "wide" | "auto";
  rounded?: "none" | "card";
  overlay?: OverlayTone;
  hoverZoom?: boolean;
  eager?: boolean;
  sizes?: string;
  fullBleed?: boolean;
  layout?: "frame" | "backdrop";
  minHeight?: "auto" | "banner" | "hero" | "cta";
  padding?: "none" | "md" | "lg" | "xl";
  align?: "start" | "center" | "end";
  underHeader?: boolean;
  topScrim?: boolean;
  children?: ReactNode;
};

const ratios = {
  portrait: "aspect-[4/5]",
  landscape: "aspect-[4/3]",
  fiveFour: "aspect-[5/4]",
  square: "aspect-square",
  wide: "aspect-video",
  auto: "",
};

const roundedRadii = {
  none: "",
  card: "rounded-card",
};

const overlayLayers: Record<OverlayTone, string[]> = {
  none: [],
  soft: ["bg-linear-to-t from-ink-950/40 via-ink-950/15 to-transparent"],
  strong: ["bg-ink-950/15", "bg-linear-to-t from-ink-950/70 via-ink-950/30 to-transparent"],
  card: ["bg-[linear-gradient(to_top,#17110f99_0%,#17110f4d_38%,#17110f1a_70%,transparent_100%)]"],
};

const topScrimLayer =
  "bg-[linear-gradient(to_bottom,rgb(23_17_15/0.6)_0%,rgb(23_17_15/0.22)_18%,transparent_38%)]";

const minHeights = {
  auto: "",
  banner: "min-h-[14rem] sm:min-h-[18rem]",
  hero: "min-h-[calc(100svh-4.5rem)]",
  cta: "min-h-[24rem] sm:min-h-[28rem]",
};

const underHeaderMinHeights = {
  auto: "",
  banner: "min-h-[calc(14rem+4.5rem)] sm:min-h-[calc(18rem+4.5rem)]",
  hero: "min-h-[100svh]",
  cta: minHeights.cta,
};

const paddings = {
  none: "",
  md: "p-6 sm:p-8",
  lg: "p-8 sm:p-12",
  xl: "p-8 py-16 sm:p-12 sm:py-24 lg:py-32",
};

const underHeaderPaddings = {
  none: "pt-[4.5rem] pb-6 sm:pb-8",
  md: "px-6 pt-[5.5rem] pb-6 sm:px-8 sm:pb-8",
  lg: "px-8 pt-[6.5rem] pb-8 sm:px-12 sm:pb-12",
  xl: "px-8 pt-[5.5rem] pb-16 sm:px-12 sm:pb-24 lg:pb-32",
};

const aligns = {
  start: "justify-start",
  center: "justify-center",
  end: "justify-end",
};

function OverlayLayers({ overlay, topScrim }: { overlay: OverlayTone; topScrim: boolean }) {
  const layers = topScrim ? [...overlayLayers[overlay], topScrimLayer] : overlayLayers[overlay];
  if (layers.length === 0) return null;
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0">
      {layers.map((layer) => (
        <div key={layer} className={cn("absolute inset-0", layer)} />
      ))}
    </div>
  );
}

export function MediaFrame({
  image,
  ratio = "portrait",
  rounded = "card",
  overlay = "soft",
  hoverZoom = false,
  eager = false,
  sizes,
  fullBleed = false,
  layout = "frame",
  minHeight = "auto",
  padding = "none",
  align = "start",
  underHeader = false,
  topScrim = false,
  children,
}: MediaFrameProps) {
  const fullBleedClasses = fullBleed ? "left-1/2 w-screen -translate-x-1/2" : "";

  if (layout === "backdrop") {
    const minHeightClass = underHeader
      ? underHeaderMinHeights[minHeight]
      : minHeights[minHeight];
    const contentPaddingClass = underHeader
      ? underHeaderPaddings[padding]
      : padding === "none"
        ? "py-6 sm:py-8"
        : paddings[padding];
    return (
      <div
        className={cn(
          "group relative isolate flex w-full flex-col",
          roundedRadii[rounded],
          minHeightClass,
          underHeader && "-mt-[4.5rem]",
          fullBleedClasses,
        )}
      >
        <div
          className={cn(
            "absolute inset-0 overflow-hidden",
            hoverZoom &&
              "transition-transform duration-700 ease-out motion-safe:group-hover:scale-[1.04]",
          )}
        >
          <Image
            src={image.src}
            alt={image.alt}
            width={image.width}
            height={image.height}
            sizes={sizes}
            eager={eager}
            fill
            aspect="auto"
            rounded="none"
            fit="cover"
          />
        </div>
        <OverlayLayers overlay={overlay} topScrim={topScrim} />
        <div
          className={cn(
            "relative z-10 flex w-full flex-1 flex-col",
            contentPaddingClass,
            aligns[align],
          )}
        >
          {children}
        </div>
      </div>
    );
  }

  const isAuto = ratio === "auto";
  return (
    <div
      className={cn(
        "group relative overflow-hidden",
        ratios[ratio],
        roundedRadii[rounded],
        fullBleedClasses,
      )}
    >
      <div
        className={cn(
          isAuto ? "relative w-full" : "absolute inset-0",
          hoverZoom &&
            "transition-transform duration-700 ease-out motion-safe:group-hover:scale-[1.04]",
        )}
      >
        <Image
          src={image.src}
          alt={image.alt}
          width={image.width}
          height={image.height}
          sizes={sizes}
          eager={eager}
          aspect="auto"
          rounded="none"
          fit="cover"
        />
      </div>
      <OverlayLayers overlay={overlay} topScrim={topScrim} />
      {children ? <div className="absolute inset-0 z-10 flex flex-col">{children}</div> : null}
    </div>
  );
}
