'use client';

import { create } from 'zustand';

export interface HistoryItem {
  id: string;
  name: string;
  path: string;
  visitedAt: number;
}

interface AppStore {
  favorites: string[];
  history: HistoryItem[];
  isCmdKOpen: boolean;
  setCmdKOpen: (open: boolean) => void;
  toggleFavorite: (toolId: string) => void;
  addHistory: (item: Omit<HistoryItem, 'visitedAt'>) => void;
  clearHistory: () => void;
  isFavorite: (toolId: string) => boolean;
}

export const useAppStore = create<AppStore>((set, get) => ({
  favorites: typeof window !== 'undefined' ? JSON.parse(localStorage.getItem('mytool_favorites') || '["json", "md5", "base64", "regex"]') : ['json', 'md5', 'base64', 'regex'],
  history: typeof window !== 'undefined' ? JSON.parse(localStorage.getItem('mytool_history') || '[]') : [],
  isCmdKOpen: false,

  setCmdKOpen: (open) => set({ isCmdKOpen: open }),

  toggleFavorite: (toolId) => {
    const { favorites } = get();
    let newFavorites: string[];
    if (favorites.includes(toolId)) {
      newFavorites = favorites.filter((id) => id !== toolId);
    } else {
      newFavorites = [...favorites, toolId];
    }
    if (typeof window !== 'undefined') {
      localStorage.setItem('mytool_favorites', JSON.stringify(newFavorites));
    }
    set({ favorites: newFavorites });
  },

  isFavorite: (toolId) => {
    return get().favorites.includes(toolId);
  },

  addHistory: (item) => {
    const { history } = get();
    const filtered = history.filter((h) => h.id !== item.id);
    const newHistory = [{ ...item, visitedAt: Date.now() }, ...filtered].slice(0, 12);
    if (typeof window !== 'undefined') {
      localStorage.setItem('mytool_history', JSON.stringify(newHistory));
    }
    set({ history: newHistory });
  },

  clearHistory: () => {
    if (typeof window !== 'undefined') {
      localStorage.removeItem('mytool_history');
    }
    set({ history: [] });
  },
}));
