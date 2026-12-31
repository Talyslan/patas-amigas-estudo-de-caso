import {
  FAVORITES_STORAGE_KEY,
  useFavoritesStore,
} from "@/features/dogs/store/useFavoritesStore/useFavoritesStore";

export function resetFavoritesStore() {
  localStorage.removeItem(FAVORITES_STORAGE_KEY);
  useFavoritesStore.setState({ favorites: [] });
  useFavoritesStore.persist.clearStorage();
}
