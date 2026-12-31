import { act, renderHook, waitFor } from "@testing-library/react";
import { createElement } from "react";
import { hydrateRoot } from "react-dom/client";
import { renderToString } from "react-dom/server";
import { beforeEach, describe, expect, it, vi } from "vitest";
import {
  useFavoritesList,
  useFavoritesStore,
  useIsFavorite,
  useToggleFavorite,
} from "@/features/dogs/store/useFavoritesStore/useFavoritesStore";

const STORAGE_KEY = "patas-amigas:favorites";

const FavoritesCount = () => createElement("span", null, String(useFavoritesList().length));

const seedStorage = (favorites: string[]) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify({ state: { favorites }, version: 0 }));
};

const corruptedStorageCases: Array<[string, string | null]> = [
  ["absent storage", null],
  ["missing favorites", JSON.stringify({ state: {}, version: 0 })],
  ["null favorites", JSON.stringify({ state: { favorites: null }, version: 0 })],
  ["string favorites", JSON.stringify({ state: { favorites: "x" }, version: 0 })],
  ["number favorites", JSON.stringify({ state: { favorites: 42 }, version: 0 })],
  ["object favorites", JSON.stringify({ state: { favorites: { bolinha: true } }, version: 0 })],
  ["invalid JSON", "{not-json"],
  ["null root", "null"],
];

describe("useFavoritesStore", () => {
  beforeEach(() => {
    localStorage.removeItem(STORAGE_KEY);
    useFavoritesStore.setState({ favorites: [] });
    useFavoritesStore.persist.clearStorage();
  });

  it("toggles favorites without duplicating ids", () => {
    const { toggleFavorite } = useFavoritesStore.getState();

    toggleFavorite("bolinha");
    toggleFavorite("nina");
    toggleFavorite("bolinha");
    toggleFavorite("bolinha");

    expect(useFavoritesStore.getState().favorites).toEqual(["nina", "bolinha"]);

    toggleFavorite("nina");

    expect(useFavoritesStore.getState().favorites).toEqual(["bolinha"]);
  });

  it("persists only favorites under the storage key", () => {
    useFavoritesStore.getState().toggleFavorite("bolinha");

    const raw = localStorage.getItem(STORAGE_KEY);

    expect(raw).not.toBeNull();
    expect(JSON.parse(raw ?? "")).toEqual({
      state: { favorites: ["bolinha"] },
      version: 0,
    });
  });

  it("rehydrates persisted favorites from storage", async () => {
    seedStorage(["bolinha", "nina"]);

    await useFavoritesStore.persist.rehydrate();

    expect(useFavoritesStore.getState().favorites).toEqual(["bolinha", "nina"]);
  });

  it("sanitizes persisted favorites to unique strings", async () => {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        state: { favorites: ["bolinha", 1, null, "nina", "bolinha", { id: "tofu" }] },
        version: 0,
      }),
    );

    await useFavoritesStore.persist.rehydrate();

    expect(useFavoritesStore.getState().favorites).toEqual(["bolinha", "nina"]);
    expect(typeof useFavoritesStore.getState().toggleFavorite).toBe("function");
  });

  it.each(corruptedStorageCases)(
    "normalizes %s favorites to an empty list on rehydration",
    async (_label, payload) => {
      if (payload === null) {
        localStorage.removeItem(STORAGE_KEY);
      } else {
        localStorage.setItem(STORAGE_KEY, payload);
      }

      await useFavoritesStore.persist.rehydrate();

      expect(useFavoritesStore.getState().favorites).toEqual([]);
    },
  );

  it("keeps the server snapshot empty while client state is populated", async () => {
    seedStorage(["bolinha"]);
    await useFavoritesStore.persist.rehydrate();

    expect(useFavoritesStore.getState().favorites).toEqual(["bolinha"]);
    expect(useFavoritesStore.getInitialState().favorites).toEqual([]);

    const html = renderToString(createElement(FavoritesCount));

    expect(html).toBe("<span>0</span>");
  });

  it("hydrates persisted favorites after server render without mismatch", async () => {
    seedStorage(["bolinha"]);
    await useFavoritesStore.persist.rehydrate();

    const container = document.createElement("div");
    container.innerHTML = renderToString(createElement(FavoritesCount));
    document.body.appendChild(container);
    const consoleError = vi.spyOn(console, "error").mockImplementation(() => {});

    const root = hydrateRoot(container, createElement(FavoritesCount));

    await waitFor(() => {
      expect(container.textContent).toBe("1");
    });
    expect(consoleError).not.toHaveBeenCalled();

    await act(async () => {
      root.unmount();
    });
    consoleError.mockRestore();
    container.remove();
  });

  it("exposes hooks that update with the store", () => {
    const { result } = renderHook(() => ({
      favorites: useFavoritesList(),
      favorite: useIsFavorite("bolinha"),
      toggleFavorite: useToggleFavorite(),
    }));

    expect(result.current.favorites).toEqual([]);
    expect(result.current.favorite).toBe(false);

    act(() => {
      result.current.toggleFavorite("bolinha");
    });

    expect(result.current.favorites).toEqual(["bolinha"]);
    expect(result.current.favorite).toBe(true);
  });

  it("derives favorite membership from the list without an isFavorite action", () => {
    const { result } = renderHook(() => ({
      nina: useIsFavorite("nina"),
      tofu: useIsFavorite("tofu"),
      toggleFavorite: useToggleFavorite(),
    }));

    expect(result.current.nina).toBe(false);

    act(() => {
      result.current.toggleFavorite("nina");
    });

    expect(result.current.nina).toBe(true);
    expect(result.current.tofu).toBe(false);
  });
});
