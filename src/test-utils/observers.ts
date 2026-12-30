import { vi } from "vitest";

type IntersectionCallback = (
  entries: IntersectionObserverEntry[],
  observer: IntersectionObserver,
) => void;

type ObserverInstance = {
  observe: ReturnType<typeof vi.fn>;
  unobserve: ReturnType<typeof vi.fn>;
  disconnect: ReturnType<typeof vi.fn>;
  takeRecords: ReturnType<typeof vi.fn>;
};

export type IntersectionObserverMockController = {
  instances: ObserverInstance[];
  trigger: (isIntersecting?: boolean, index?: number) => void;
  restore: () => void;
};

export function installIntersectionObserverMock(): IntersectionObserverMockController {
  const original = globalThis.IntersectionObserver;
  const callbacks: IntersectionCallback[] = [];
  const instances: ObserverInstance[] = [];

  class IntersectionObserverMock implements IntersectionObserver {
    readonly root = null;
    readonly rootMargin = "";
    readonly thresholds: ReadonlyArray<number> = [];
    readonly observe = vi.fn();
    readonly unobserve = vi.fn();
    readonly disconnect = vi.fn();
    readonly takeRecords = vi.fn<() => IntersectionObserverEntry[]>(() => []);

    constructor(callback: IntersectionCallback) {
      callbacks.push(callback);
      instances.push(this);
    }
  }

  globalThis.IntersectionObserver =
    IntersectionObserverMock as unknown as typeof IntersectionObserver;

  const trigger = (isIntersecting = true, index = callbacks.length - 1) => {
    const callback = callbacks[index];
    const instance = instances[index];
    if (!callback || !instance) return;
    callback(
      [{ isIntersecting } as IntersectionObserverEntry],
      instance as unknown as IntersectionObserver,
    );
  };

  const restore = () => {
    if (original) {
      globalThis.IntersectionObserver = original;
      return;
    }
    delete (globalThis as { IntersectionObserver?: typeof IntersectionObserver })
      .IntersectionObserver;
  };

  return { instances, trigger, restore };
}

export type MatchMediaMockController = {
  matchesMock: ReturnType<typeof vi.fn>;
  restore: () => void;
};

export function installMatchMediaMock(matches: boolean): MatchMediaMockController {
  const original = window.matchMedia;
  const matchesMock = vi.fn((query: string) => ({
    matches,
    media: query,
    onchange: null,
    addListener: vi.fn(),
    removeListener: vi.fn(),
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
    dispatchEvent: vi.fn(),
  }));

  Object.defineProperty(window, "matchMedia", {
    configurable: true,
    writable: true,
    value: matchesMock,
  });

  const restore = () => {
    if (original) {
      Object.defineProperty(window, "matchMedia", {
        configurable: true,
        writable: true,
        value: original,
      });
      return;
    }
    delete (window as { matchMedia?: typeof window.matchMedia }).matchMedia;
  };

  return { matchesMock, restore };
}

export type ResizeObserverMockController = {
  observe: ReturnType<typeof vi.fn>;
  unobserve: ReturnType<typeof vi.fn>;
  disconnect: ReturnType<typeof vi.fn>;
  restore: () => void;
};

export function installResizeObserverMock(): ResizeObserverMockController {
  const original = globalThis.ResizeObserver;
  const observe = vi.fn();
  const unobserve = vi.fn();
  const disconnect = vi.fn();

  class ResizeObserverMock implements ResizeObserver {
    observe = observe;
    unobserve = unobserve;
    disconnect = disconnect;
  }

  globalThis.ResizeObserver = ResizeObserverMock as unknown as typeof ResizeObserver;

  const restore = () => {
    if (original) {
      globalThis.ResizeObserver = original;
      return;
    }
    delete (globalThis as { ResizeObserver?: typeof ResizeObserver }).ResizeObserver;
  };

  return { observe, unobserve, disconnect, restore };
}
