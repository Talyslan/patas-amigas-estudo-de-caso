import { describe, expect, it } from "vitest";
import { carouselConfig } from "@/components/ui/primitives/carousel-config/carousel-config";

describe("carousel-config", () => {
  it("maps one per view without breakpoints", () => {
    expect(carouselConfig("one", "md")).toEqual({
      slidesPerView: 1,
      spaceBetween: 16,
      breakpoints: {},
    });
  });

  it("maps two per view starting at sm", () => {
    expect(carouselConfig("two", "sm")).toEqual({
      slidesPerView: 1,
      spaceBetween: 12,
      breakpoints: { 640: { slidesPerView: 2 } },
    });
  });

  it("maps three per view with sm and md breakpoints", () => {
    expect(carouselConfig("three", "md")).toEqual({
      slidesPerView: 1,
      spaceBetween: 16,
      breakpoints: {
        640: { slidesPerView: 2 },
        768: { slidesPerView: 3 },
      },
    });
  });

  it("maps five per view with two on mobile and five from md", () => {
    expect(carouselConfig("five", "lg")).toEqual({
      slidesPerView: 2,
      spaceBetween: 24,
      breakpoints: { 768: { slidesPerView: 5 } },
    });
  });
});
