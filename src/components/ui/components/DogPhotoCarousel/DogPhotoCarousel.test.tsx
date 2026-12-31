import "@testing-library/jest-dom/vitest";
import { render, screen, within } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { DogPhotoCarousel } from "@/components/ui/components/DogPhotoCarousel/DogPhotoCarousel";
import { resetSwiperInstances, swiperInstances } from "@/test-utils/swiper-mock";
import type { LocalImage } from "@/types/media";

vi.mock("swiper", async () => await import("@/test-utils/swiper-mock"));
vi.mock("swiper/modules", async () => await import("@/test-utils/swiper-mock"));
vi.mock("swiper/css", () => ({}));

const photos: LocalImage[] = [
  { src: "/images/dogs/bolinha.webp", alt: "Bolinha sorrindo", width: 800, height: 1000 },
  { src: "/images/dogs/luna.webp", alt: "Luna na grama", width: 1200, height: 1500 },
  { src: "/images/dogs/tofu.webp", alt: "Tofu olhando", width: 800, height: 1000 },
  { src: "/images/dogs/mel.webp", alt: "Mel correndo", width: 800, height: 1000 },
];

beforeEach(() => {
  resetSwiperInstances();
});

describe("DogPhotoCarousel component", () => {
  it("renders a nested carousel with every photo, controls and counter", () => {
    render(<DogPhotoCarousel photos={photos} label="Fotos de Bolinha" eager />);

    const region = screen.getByRole("region", { name: "Fotos de Bolinha" });
    expect(within(region).getAllByRole("group")).toHaveLength(4);
    expect(within(region).getByText("1 / 4")).toBeInTheDocument();
    expect(
      within(region).getByRole("button", { name: "Anterior — Fotos de Bolinha" }),
    ).toBeDisabled();
    expect(
      within(region).getByRole("button", { name: "Próximo — Fotos de Bolinha" }),
    ).toBeEnabled();

    photos.forEach((photo) => {
      expect(within(region).getByAltText(photo.alt)).toBeInTheDocument();
    });

    const slides = within(region).getAllByRole("group");
    expect(slides[0].firstElementChild).toHaveClass("aspect-[4/5]");
    expect(slides[0].firstElementChild).toHaveClass("rounded-card");
    expect(slides[0].querySelector('[aria-hidden="true"]')).not.toBeNull();
    expect(slides[0].querySelector('[aria-hidden="true"]')?.firstElementChild).toHaveClass(
      "from-ink-950/40",
    );

    expect(within(region).getByAltText(photos[0].alt)).toHaveAttribute("loading", "eager");
    expect(within(region).getByAltText(photos[1].alt)).toHaveAttribute("loading", "lazy");

    expect(swiperInstances).toHaveLength(1);
    expect(swiperInstances[0].options.nested).toBe(true);
    expect(swiperInstances[0].options.slidesPerView).toBe(1);
  });

  it("can hide controls and counter", () => {
    render(
      <DogPhotoCarousel
        photos={photos}
        label="Fotos de Bolinha"
        controls={false}
        counter={false}
      />,
    );

    expect(screen.queryByRole("button", { name: "Anterior — Fotos de Bolinha" })).toBeNull();
    expect(screen.queryByText("1 / 4")).toBeNull();
    expect(screen.getByRole("region", { name: "Fotos de Bolinha" })).toBeInTheDocument();
  });

  it("uses landscape frames and card overlay when requested", () => {
    render(
      <DogPhotoCarousel
        photos={photos}
        label="Fotos de Bolinha"
        ratio="landscape"
        overlay="card"
      />,
    );

    const region = screen.getByRole("region", { name: "Fotos de Bolinha" });
    const firstSlide = within(region).getAllByRole("group")[0];
    expect(firstSlide.firstElementChild).toHaveClass("aspect-[4/3]");
    expect(firstSlide.querySelector('[aria-hidden="true"]')?.firstElementChild).toHaveClass(
      "bg-[linear-gradient(to_top,#17110f99_0%,#17110f4d_38%,#17110f1a_70%,transparent_100%)]",
    );
  });
});
