"use client";

import "swiper/css";
import { CaretLeft, CaretRight } from "@phosphor-icons/react";
import { useCallback, useRef, useState } from "react";
import type { KeyboardEvent, PointerEvent, ReactNode } from "react";
import Swiper from "swiper";
import { A11y } from "swiper/modules";
import { CarouselControls } from "@/components/ui/primitives/CarouselControls";
import {
  carouselConfig,
  type CarouselGap,
  type CarouselPerView,
} from "@/components/ui/primitives/carousel-config/carousel-config";
import { Stack } from "@/components/ui/primitives/Stack";

type CarouselItem = {
  key: string;
  content: ReactNode;
};

type CarouselProps = {
  items: CarouselItem[];
  label: string;
  perView?: CarouselPerView;
  gap?: CarouselGap;
  controls?: boolean;
  counter?: boolean;
  controlsPlacement?: "below" | "overlay";
  nested?: boolean;
  initialSlide?: number;
};

type CarouselState = {
  current: number;
  canPrev: boolean;
  canNext: boolean;
};

const carouselRootSelector = "[data-carousel-root]";
const interactiveSelector = "a, button, input, select, textarea";

function clampIndex(index: number, total: number) {
  if (total <= 0) return 0;
  return Math.min(Math.max(index, 0), total - 1);
}

function isNestedTarget(target: EventTarget | null, currentTarget: EventTarget | null) {
  if (!(target instanceof Element)) return true;
  return target.closest(carouselRootSelector) !== currentTarget;
}

export function Carousel({
  items,
  label,
  perView = "one",
  gap = "md",
  controls = true,
  counter = true,
  controlsPlacement = "below",
  nested = false,
  initialSlide = 0,
}: CarouselProps) {
  const overlayControls = controlsPlacement === "overlay";
  const total = items.length;
  const startIndex = clampIndex(initialSlide, total);
  const swiperRef = useRef<Swiper | null>(null);
  const nodeRef = useRef<HTMLDivElement | null>(null);
  const [state, setState] = useState<CarouselState>({
    current: total > 0 ? startIndex + 1 : 0,
    canPrev: startIndex > 0,
    canNext: total > startIndex + 1,
  });

  const initializeSwiper = useCallback(
    (node: HTMLDivElement) => {
      if (swiperRef.current && !swiperRef.current.destroyed) {
        return swiperRef.current;
      }

      const config = carouselConfig(perView, gap);
      const swiper = new Swiper(node, {
        ...config,
        modules: [A11y],
        loop: false,
        nested,
        initialSlide: clampIndex(initialSlide, total),
        slidesPerView: config.slidesPerView,
        spaceBetween: config.spaceBetween,
        breakpoints: config.breakpoints,
        a11y: {
          enabled: true,
          prevSlideMessage: `Anterior — ${label}`,
          nextSlideMessage: `Próximo — ${label}`,
          firstSlideMessage: "Este é o primeiro slide",
          lastSlideMessage: "Este é o último slide",
          slideLabelMessage: "{{index}} de {{slidesLength}}",
          slideRole: "group",
        },
      });
      swiperRef.current = swiper;

      const syncState = () => {
        if (swiper.destroyed || swiper.width === 0) return;
        const next = {
          current: swiper.activeIndex + 1,
          canPrev: !swiper.isBeginning,
          canNext: !swiper.isEnd,
        };
        setState((previous) =>
          previous.current === next.current &&
          previous.canPrev === next.canPrev &&
          previous.canNext === next.canNext
            ? previous
            : next,
        );
      };

      syncState();
      (["slideChange", "slidesUpdated", "resize", "breakpoint"] as const).forEach((event) => {
        swiper.on(event, syncState);
      });

      return swiper;
    },
    [gap, initialSlide, label, nested, perView, total],
  );

  const ensureSwiper = useCallback(() => {
    const node = nodeRef.current;
    if (!node) return null;
    return initializeSwiper(node);
  }, [initializeSwiper]);

  const attachRef = useCallback(
    (node: HTMLDivElement | null) => {
      if (!node) return;
      nodeRef.current = node;
      let observer: IntersectionObserver | null = null;

      const initialize = () => {
        observer?.disconnect();
        observer = null;
        initializeSwiper(node);
      };

      if (typeof IntersectionObserver === "undefined") {
        initialize();
      } else {
        observer = new IntersectionObserver((entries) => {
          if (entries.some((entry) => entry.isIntersecting)) {
            initialize();
          }
        });
        observer.observe(node);
      }

      return () => {
        observer?.disconnect();
        observer = null;
        if (nodeRef.current === node) {
          nodeRef.current = null;
        }
        const swiper = swiperRef.current;
        swiperRef.current = null;
        if (swiper && !swiper.destroyed) {
          swiper.destroy(true, true);
        }
      };
    },
    [initializeSwiper],
  );

  const handlePrev = () => {
    ensureSwiper()?.slidePrev();
  };

  const handleNext = () => {
    ensureSwiper()?.slideNext();
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    if (isNestedTarget(event.target, event.currentTarget)) return;
    const swiper = ensureSwiper();
    if (!swiper) return;
    event.preventDefault();
    event.stopPropagation();
    if (event.key === "ArrowLeft") {
      swiper.slidePrev();
    } else {
      swiper.slideNext();
    }
  };

  const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (isNestedTarget(event.target, event.currentTarget)) return;
    if (!(event.target instanceof Element)) return;
    if (event.target.closest(interactiveSelector)) return;
    event.currentTarget.focus();
  };

  return (
    <div
      role="region"
      aria-roledescription="carrossel"
      aria-label={label}
      tabIndex={0}
      data-carousel-root=""
      onKeyDown={handleKeyDown}
      onPointerDown={handlePointerDown}
      className="focus-visible:outline-clay-500 focus-visible:outline-2 focus-visible:outline-offset-2"
    >
      <Stack gap="sm" className={overlayControls ? "relative" : undefined}>
        <div
          ref={attachRef}
          className="swiper w-full cursor-grab select-none active:cursor-grabbing"
        >
          <div className="swiper-wrapper items-stretch!">
            {items.map((item, index) => (
              <div
                key={item.key}
                className="swiper-slide flex! h-auto! [&>*]:h-full! [&>*]:w-full!"
                role="group"
                aria-roledescription="slide"
                aria-label={`${index + 1} de ${total}`}
              >
                {item.content}
              </div>
            ))}
          </div>
        </div>
        <div className={overlayControls ? "absolute inset-x-0 bottom-0 z-20 px-3 pb-3" : undefined}>
          <CarouselControls
            label={label}
            current={state.current}
            total={total}
            canPrev={state.canPrev}
            canNext={state.canNext}
            onPrev={handlePrev}
            onNext={handleNext}
            showControls={controls}
            showCounter={counter}
            tone={overlayControls ? "overlay" : "default"}
            prevIcon={<CaretLeft size={20} aria-hidden="true" />}
            nextIcon={<CaretRight size={20} aria-hidden="true" />}
          />
        </div>
      </Stack>
    </div>
  );
}
