import { vi } from "vitest";

type SwiperHandler = () => void;

export type SwiperOptions = {
  slidesPerView?: number;
  spaceBetween?: number;
  breakpoints?: Record<number, { slidesPerView: number }>;
  initialSlide?: number;
  nested?: boolean;
  loop?: boolean;
  modules?: unknown[];
  keyboard?: unknown;
  a11y?: unknown;
};

export const A11y = { name: "a11y" };
export const Keyboard = { name: "keyboard" };

export const swiperInstances: MockSwiper[] = [];

export function resetSwiperInstances() {
  swiperInstances.length = 0;
}

export class MockSwiper {
  destroyed = false;
  width = 1200;
  activeIndex = 0;
  isBeginning = true;
  isEnd = false;
  readonly node: HTMLElement;
  readonly options: SwiperOptions;
  readonly handlers = new Map<string, SwiperHandler[]>();

  readonly on = vi.fn((event: string, handler: SwiperHandler) => {
    const existing = this.handlers.get(event) ?? [];
    existing.push(handler);
    this.handlers.set(event, existing);
  });

  readonly slidePrev = vi.fn(() => {
    this.goTo(this.activeIndex - 1);
  });

  readonly slideNext = vi.fn(() => {
    this.goTo(this.activeIndex + 1);
  });

  readonly destroy = vi.fn(() => {
    this.destroyed = true;
  });

  constructor(node: HTMLElement, options: SwiperOptions = {}) {
    this.node = node;
    this.options = options;
    this.activeIndex = Number(options.initialSlide ?? 0);
    this.updateEdges();
    swiperInstances.push(this);
  }

  private slideCount() {
    return this.node.querySelectorAll(".swiper-slide").length;
  }

  private updateEdges() {
    const perView = Number(this.options.slidesPerView ?? 1);
    this.isBeginning = this.activeIndex <= 0;
    this.isEnd = this.activeIndex + perView >= this.slideCount();
  }

  private goTo(index: number) {
    const perView = Number(this.options.slidesPerView ?? 1);
    const maxIndex = Math.max(0, this.slideCount() - perView);
    this.activeIndex = Math.min(Math.max(index, 0), maxIndex);
    this.updateEdges();
    this.emit("slideChange");
  }

  emit(event: string) {
    this.handlers.get(event)?.forEach((handler) => handler());
  }
}

export default MockSwiper;
