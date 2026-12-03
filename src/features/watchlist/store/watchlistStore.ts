import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface WatchlistEntry {
  movieId: number;
  addedAt: number;
  watched: boolean;
}

interface WatchlistState {
  entries: WatchlistEntry[];
  add: (movieId: number) => void;
  remove: (movieId: number) => void;
  toggleWatched: (movieId: number) => void;
}

export const useWatchlistStore = create<WatchlistState>()(
  persist(
    (set) => ({
      entries: [],
      add: (movieId) =>
        set((state) =>
          state.entries.some((e) => e.movieId === movieId)
            ? state
            : { entries: [{ movieId, addedAt: Date.now(), watched: false }, ...state.entries] },
        ),
      remove: (movieId) =>
        set((state) => ({ entries: state.entries.filter((e) => e.movieId !== movieId) })),
      toggleWatched: (movieId) =>
        set((state) => ({
          entries: state.entries.map((e) =>
            e.movieId === movieId ? { ...e, watched: !e.watched } : e,
          ),
        })),
    }),
    {
      name: 'movie-explorer:watchlist', // ключ у localStorage
      version: 1,
      partialize: (state) => ({ entries: state.entries }), // зберігаємо дані, не функції
    },
  ),
);