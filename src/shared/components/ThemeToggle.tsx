import { useUiStore } from '../store/uiStore';

export default function ThemeToggle() {
  const theme = useUiStore((s) => s.theme);
  const toggleTheme = useUiStore((s) => s.toggleTheme);
  const isDark = theme === 'dark';

  return (
    <button
      className="theme-toggle"
      type="button"
      aria-pressed={isDark}
      aria-label="Темна тема"
      onClick={toggleTheme}
    >
      {isDark ? '☀️ Світла' : '🌙 Темна'}
    </button>
  );
}