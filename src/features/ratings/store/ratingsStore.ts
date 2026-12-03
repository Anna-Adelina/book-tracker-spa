import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { UserRating } from '../types';

interface RatingsState {
  guestSessionId: string | null;
  ratings: Record<number, UserRating>; // ключ: id фільму
  setGuestSessionId: (id: string) => void;
  saveRating: (movieId: number, data: Pick<UserRating, 'score' | 'comment'>) => void;
  removeRating: (movieId: number) => void;
}

export const useRatingsStore = create<RatingsState>()(
  persist(
    (set) => ({
      guestSessionId: null,
      ratings: {},
      setGuestSessionId: (id) => set({ guestSessionId: id }),
      saveRating: (movieId, data) =>
        set((state) => ({
          ratings: { ...state.ratings, [movieId]: { ...data, ratedAt: Date.now() } },
        })),
      removeRating: (movieId) =>
        set((state) => {
          const next = { ...state.ratings };
          delete next[movieId];
          return { ratings: next };
        }),
    }),
    {
      name: 'movie-explorer:ratings',
      version: 1,
      partialize: (state) => ({ guestSessionId: state.guestSessionId, ratings: state.ratings }),
    },
  ),
);