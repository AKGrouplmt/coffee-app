import React, { createContext, useContext, useState, ReactNode } from 'react';

interface FavoritesContextType {
  favorites: string[];
  toggleFavorite: (coffeeId: string) => void;
  isFavorite: (coffeeId: string) => boolean;
}

const FavoritesContext = createContext<FavoritesContextType | undefined>(undefined);

export function FavoritesProvider({ children }: { children: ReactNode }) {
  const [favorites, setFavorites] = useState<string[]>([]);

  const toggleFavorite = (coffeeId: string) => {
    setFavorites(current =>
      current.includes(coffeeId)
        ? current.filter(id => id !== coffeeId)
        : [...current, coffeeId]
    );
  };

  const isFavorite = (coffeeId: string) => {
    return favorites.includes(coffeeId);
  };

  return (
    <FavoritesContext.Provider value={{
      favorites,
      toggleFavorite,
      isFavorite,
    }}>
      {children}
    </FavoritesContext.Provider>
  );
}

export function useFavorites() {
  const context = useContext(FavoritesContext);
  if (context === undefined) {
    throw new Error('useFavorites must be used within a FavoritesProvider');
  }
  return context;
}