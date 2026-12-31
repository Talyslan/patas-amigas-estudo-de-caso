import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

export const FAVORITES_STORAGE_KEY = "patas-amigas:favorites";

type FavoritesState = {
  favorites: string[];
  toggleFavorite: (id: string) => void;
};

type PersistedFavorites = Pick<FavoritesState, "favorites">;

const sanitizeFavorites = (value: unknown): string[] => {
  if (!Array.isArray(value)) {
    return [];
  }

  const seen = new Set<string>();
  const favorites: string[] = [];

  for (const item of value) {
    if (typeof item === "string" && !seen.has(item)) {
      seen.add(item);
      favorites.push(item);
    }
  }

  return favorites;
};

const readPersistedFavorites = (persistedState: unknown): unknown => {
  if (typeof persistedState !== "object" || persistedState === null) {
    return undefined;
  }

  return (persistedState as { favorites?: unknown }).favorites;
};

const mergePersistedFavorites = (
  persistedState: unknown,
  currentState: FavoritesState,
): FavoritesState => ({
  ...currentState,
  favorites: sanitizeFavorites(readPersistedFavorites(persistedState)),
});

const createFavoritesStorage = () => {
  if (typeof window === "undefined") {
    return undefined;
  }

  return createJSONStorage<PersistedFavorites>(() => window.localStorage);
};

export const useFavoritesStore = create<FavoritesState>()(
  persist(
    (set) => ({
      favorites: [],
      toggleFavorite: (id) =>
        set((state) => ({
          favorites: state.favorites.includes(id)
            ? state.favorites.filter((favoriteId) => favoriteId !== id)
            : [...state.favorites, id],
        })),
    }),
    {
      name: FAVORITES_STORAGE_KEY,
      partialize: (state): PersistedFavorites => ({ favorites: state.favorites }),
      merge: mergePersistedFavorites,
      storage: createFavoritesStorage(),
    },
  ),
);

export const useFavoritesList = () => useFavoritesStore((state) => state.favorites);

export const useIsFavorite = (id: string) =>
  useFavoritesStore((state) => state.favorites.includes(id));

export const useToggleFavorite = () => useFavoritesStore((state) => state.toggleFavorite);
