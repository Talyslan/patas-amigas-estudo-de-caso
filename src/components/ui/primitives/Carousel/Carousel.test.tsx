import "@testing-library/jest-dom/vitest";
import { fireEvent, render, screen, within } from "@testing-library/react";
import { renderToString } from "react-dom/server";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { Carousel } from "@/components/ui/primitives/Carousel/Carousel";
import { installIntersectionObserverMock } from "@/test-utils/observers";
import { A11y, resetSwiperInstances, swiperInstances } from "@/test-utils/swiper-mock";

vi.mock("swiper", async () => await import("@/test-utils/swiper-mock"));
vi.mock("swiper/modules", async () => await import("@/test-utils/swiper-mock"));
vi.mock("swiper/css", () => ({}));

const makeItems = (count: number) =>
  Array.from({ length: count }, (_, index) => ({
    key: `item-${index}`,
    content: <p>{`Cão ${index + 1}`}</p>,
  }));

beforeEach(() => {
  resetSwiperInstances();
});

describe("Carousel primitive", () => {
  it("renders deterministic SSR slides, controls and counter", () => {
    const html = renderToString(<Carousel items={makeItems(3)} label="Galeria de cães" />);

    expect(html).toContain('role="region"');
    expect(html).toContain('aria-roledescription="carrossel"');
    expect(html).toContain('aria-label="Galeria de cães"');
    expect(html).toContain('tabindex="0"');
    expect(html).toContain("data-carousel-root");
    expect(html).toContain('aria-roledescription="slide"');
    expect(html).toContain('aria-label="1 de 3"');
    expect(html).toContain('aria-label="3 de 3"');
    expect(html).toContain('aria-label="Anterior — Galeria de cães"');
    expect(html).toContain('aria-label="Próximo — Galeria de cães"');
    expect(html).toContain("1 / 3");
    expect(html.match(/Cão 1/g)).toHaveLength(1);
    expect(html.match(/Cão 2/g)).toHaveLength(1);
    expect(html.match(/Cão 3/g)).toHaveLength(1);
  });

  it("initializes Swiper with accessibility options and no keyboard module", () => {
    render(<Carousel items={makeItems(3)} label="Galeria de cães" perView="three" gap="lg" />);

    expect(swiperInstances).toHaveLength(1);
    const swiper = swiperInstances[0];
    expect(swiper.options.modules).toEqual([A11y]);
    expect(swiper.options.loop).toBe(false);
    expect(swiper.options.nested).toBe(false);
    expect(swiper.options.initialSlide).toBe(0);
    expect(swiper.options.slidesPerView).toBe(1);
    expect(swiper.options.spaceBetween).toBe(24);
    expect(swiper.options.breakpoints).toEqual({
      640: { slidesPerView: 2 },
      768: { slidesPerView: 3 },
    });
    expect(swiper.options.keyboard).toBeUndefined();
    expect(swiper.options.a11y).toMatchObject({
      enabled: true,
      prevSlideMessage: "Anterior — Galeria de cães",
      nextSlideMessage: "Próximo — Galeria de cães",
      slideRole: "group",
    });
  });

  it("defers Swiper initialization until the carousel intersects the viewport", () => {
    const intersectionObserver = installIntersectionObserverMock();
    const { unmount } = render(<Carousel items={makeItems(2)} label="Galeria" />);

    expect(swiperInstances).toHaveLength(0);
    expect(intersectionObserver.instances).toHaveLength(1);
    expect(intersectionObserver.instances[0].observe).toHaveBeenCalledTimes(1);

    intersectionObserver.trigger(false);
    expect(swiperInstances).toHaveLength(0);

    intersectionObserver.trigger(true);
    expect(swiperInstances).toHaveLength(1);
    expect(intersectionObserver.instances[0].disconnect).toHaveBeenCalled();

    unmount();
    intersectionObserver.restore();
    expect(swiperInstances[0].destroy).toHaveBeenCalledWith(true, true);
  });

  it("initializes Swiper on demand when controls are used before intersection", () => {
    const intersectionObserver = installIntersectionObserverMock();
    const { unmount } = render(<Carousel items={makeItems(2)} label="Galeria" />);

    expect(swiperInstances).toHaveLength(0);
    fireEvent.click(screen.getByRole("button", { name: "Próximo — Galeria" }));

    expect(swiperInstances).toHaveLength(1);
    expect(swiperInstances[0].slideNext).toHaveBeenCalledTimes(1);
    expect(screen.getByText("2 / 2")).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Anterior — Galeria" }));
    expect(swiperInstances).toHaveLength(1);
    expect(swiperInstances[0].slidePrev).toHaveBeenCalledTimes(1);
    expect(screen.getByText("1 / 2")).toBeInTheDocument();

    intersectionObserver.trigger(true);
    expect(swiperInstances).toHaveLength(1);

    unmount();
    intersectionObserver.restore();
  });

  it("moves only the carousel that owns the keyboard event", () => {
    render(
      <Carousel
        items={[
          { key: "inner", content: <Carousel items={makeItems(3)} label="Interno" /> },
          { key: "extra", content: <p>Extra</p> },
        ]}
        label="Externo"
      />,
    );

    const innerRoot = screen.getByRole("region", { name: "Interno" });
    const outerRoot = screen.getByRole("region", { name: "Externo" });
    const innerSwiper = swiperInstances.find((swiper) => innerRoot.contains(swiper.node));
    const outerSwiper = swiperInstances.find(
      (swiper) => outerRoot.contains(swiper.node) && !innerRoot.contains(swiper.node),
    );
    expect(innerSwiper).toBeDefined();
    expect(outerSwiper).toBeDefined();

    innerRoot.focus();
    fireEvent.keyDown(innerRoot, { key: "ArrowRight" });

    expect(innerSwiper?.slideNext).toHaveBeenCalledTimes(1);
    expect(outerSwiper?.slideNext).not.toHaveBeenCalled();
    expect(within(innerRoot).getByText("2 / 3")).toBeInTheDocument();
    expect(within(outerRoot).getByText("1 / 2")).toBeInTheDocument();

    fireEvent.keyDown(innerRoot, { key: "ArrowLeft" });
    expect(innerSwiper?.slidePrev).toHaveBeenCalledTimes(1);
    expect(outerSwiper?.slidePrev).not.toHaveBeenCalled();
  });

  it("renders unique slides with group accessibility labels", () => {
    render(<Carousel items={makeItems(3)} label="Galeria de cães" />);

    const region = screen.getByRole("region", { name: "Galeria de cães" });
    expect(region).toHaveAttribute("aria-roledescription", "carrossel");
    const slides = within(region).getAllByRole("group");
    expect(slides).toHaveLength(3);
    slides.forEach((slide, index) => {
      expect(slide).toHaveAttribute("aria-roledescription", "slide");
      expect(slide).toHaveAttribute("aria-label", `${index + 1} de 3`);
    });
    expect(screen.getAllByText("Cão 1")).toHaveLength(1);
    expect(screen.getAllByText("Cão 2")).toHaveLength(1);
    expect(screen.getAllByText("Cão 3")).toHaveLength(1);
  });

  it("navigates and disables controls at the edges", () => {
    render(<Carousel items={makeItems(2)} label="Galeria" />);

    const swiper = swiperInstances[0];
    const prev = screen.getByRole("button", { name: "Anterior — Galeria" });
    const next = screen.getByRole("button", { name: "Próximo — Galeria" });
    expect(screen.getByText("1 / 2")).toBeInTheDocument();
    expect(prev).toBeDisabled();
    expect(next).toBeEnabled();

    fireEvent.click(next);

    expect(swiper.slideNext).toHaveBeenCalledTimes(1);
    expect(screen.getByText("2 / 2")).toBeInTheDocument();
    expect(prev).toBeEnabled();
    expect(next).toBeDisabled();

    fireEvent.click(prev);

    expect(swiper.slidePrev).toHaveBeenCalledTimes(1);
    expect(screen.getByText("1 / 2")).toBeInTheDocument();
    expect(prev).toBeDisabled();
    expect(next).toBeEnabled();
  });

  it("honors initialSlide for the counter and edge state", () => {
    render(<Carousel items={makeItems(3)} label="Galeria" initialSlide={1} />);

    expect(screen.getByText("2 / 3")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Anterior — Galeria" })).toBeEnabled();
    expect(screen.getByRole("button", { name: "Próximo — Galeria" })).toBeEnabled();
  });

  it("can hide controls and counter", () => {
    render(<Carousel items={makeItems(2)} label="Galeria" controls={false} counter={false} />);

    expect(screen.queryByRole("button", { name: "Anterior — Galeria" })).toBeNull();
    expect(screen.queryByRole("button", { name: "Próximo — Galeria" })).toBeNull();
    expect(screen.queryByText("1 / 2")).toBeNull();
    expect(screen.getByRole("region", { name: "Galeria" })).toBeInTheDocument();
  });

  it("destroys Swiper when unmounted", () => {
    const { unmount } = render(<Carousel items={makeItems(2)} label="Galeria" />);

    const swiper = swiperInstances[0];
    unmount();

    expect(swiper.destroy).toHaveBeenCalledWith(true, true);
  });
});
