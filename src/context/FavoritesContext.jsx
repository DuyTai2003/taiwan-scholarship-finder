import { createContext, useContext, useState, useEffect } from 'react';
import { safeJsonParse } from '../utils/safeFetchJSON';

const FavoritesContext = createContext();

const STORAGE_KEY = 'scholarshipFavorites';

function loadFavorites() {
  try {
    const parsed = safeJsonParse(localStorage.getItem(STORAGE_KEY), []);
    return Array.isArray(parsed) ? [...new Set(parsed.filter(Number.isInteger))] : [];
  } catch { return []; }
}

export function FavoritesProvider({ children }) {
  const [favorites, setFavorites] = useState(loadFavorites);

  const [temporary, setTemporary] = useState(false);
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(favorites));
    } catch { setTemporary(true); }
  }, [favorites]);

  const toggleFavorite = (id) => {
    setFavorites(prev =>
      prev.includes(id) ? prev.filter(fid => fid !== id) : [...prev, id]
    );
  };

  const isFavorite = (id) => favorites.includes(id);

  return (
    <FavoritesContext.Provider value={{ favorites, toggleFavorite, isFavorite, temporary }}>
      {children}
    </FavoritesContext.Provider>
  );
}

export function useFavorites() {
  const context = useContext(FavoritesContext);
  if (!context) throw new Error('useFavorites must be used within FavoritesProvider');
  return context;
}
