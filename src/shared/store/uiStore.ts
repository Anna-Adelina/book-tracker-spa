import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type Theme = 'light' | 'dark';

interface UiState {
  theme: Theme;
  toggleTheme: () => void;
}

export const useUiStore = create<UiState>()(
  persist(
    (set) => ({
      // перший візит: беремо системну тему, далі діє збережений вибір
      theme: window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light',
      toggleTheme: () => set((s) => ({ theme: s.theme === 'light' ? 'dark' : 'light' })),
    }),
    {
      name: 'movie-explorer:ui',
      version: 1,
      partialize: (state) => ({ theme: state.theme }),
    },
  ),
);

// атрибут на <html> виставляємо одразу при завантаженні модуля, щоб не було «спалаху» світлої теми
function applyTheme(theme: Theme) {
  document.documentElement.dataset.theme = theme;
}
applyTheme(useUiStore.getState().theme);
useUiStore.subscribe((state) => applyTheme(state.theme));