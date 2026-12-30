export type CarouselPerView = "one" | "two" | "three" | "five";

export type CarouselGap = "sm" | "md" | "lg";

export type CarouselBreakpoint = {
  slidesPerView: number;
};

export type CarouselConfig = {
  slidesPerView: number;
  spaceBetween: number;
  breakpoints: Record<number, CarouselBreakpoint>;
};

const spaceByGap: Record<CarouselGap, number> = {
  sm: 12,
  md: 16,
  lg: 24,
};

const baseSlidesPerView: Record<CarouselPerView, number> = {
  one: 1,
  two: 1,
  three: 1,
  five: 2,
};

const breakpointsByPerView: Record<CarouselPerView, Record<number, CarouselBreakpoint>> = {
  one: {},
  two: { 640: { slidesPerView: 2 } },
  three: { 640: { slidesPerView: 2 }, 768: { slidesPerView: 3 } },
  five: { 768: { slidesPerView: 5 } },
};

export function carouselConfig(perView: CarouselPerView, gap: CarouselGap): CarouselConfig {
  return {
    slidesPerView: baseSlidesPerView[perView],
    spaceBetween: spaceByGap[gap],
    breakpoints: breakpointsByPerView[perView],
  };
}
