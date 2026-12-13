import { createContext, ReactNode, useContext, useEffect, useState } from "react";
import { Game } from "./useGames";

// Favorites are saved in this browser (localStorage), no account needed
const STORAGE_KEY = "game-hub-favorites";

interface FavoritesContextValue {
  favorites: Game[];
  isFavorite: (id: number) => boolean;
  toggleFavorite: (game: Game) => void;
}

const FavoritesContext = createContext<FavoritesContextValue | null>(null);

const readStored = (): Game[] => {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
  } catch {
    return [];
  }
};

export const FavoritesProvider = ({ children }: { children: ReactNode }) => {
  const [favorites, setFavorites] = useState<Game[]>(readStored);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(favorites));
  }, [favorites]);

  const isFavorite = (id: number) => favorites.some((g) => g.id === id);

  const toggleFavorite = (game: Game) => {
    setFavorites((prev) =>
      prev.some((g) => g.id === game.id)
        ? prev.filter((g) => g.id !== game.id)
        : [
            ...prev,
            {
              id: game.id,
              name: game.name,
              slug: game.slug,
              background_image: game.background_image,
              parent_platforms: game.parent_platforms || [],
              metacritic: game.metacritic,
            },
          ]
    );
  };

  return (
    <FavoritesContext.Provider value={{ favorites, isFavorite, toggleFavorite }}>
      {children}
    </FavoritesContext.Provider>
  );
};

const useFavorites = () => {
  const ctx = useContext(FavoritesContext);
  if (!ctx) throw new Error("useFavorites must be used inside FavoritesProvider");
  return ctx;
};

export default useFavorites;
