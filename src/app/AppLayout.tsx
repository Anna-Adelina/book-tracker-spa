import { NavLink, Outlet } from 'react-router';
import { useWatchlistStore } from '../features/watchlist/store/watchlistStore';

export default function AppLayout() {
  const watchlistCount = useWatchlistStore((s) => s.entries.length);
  return (
    <div className="layout">
      <header className="header">
        <NavLink className="header__logo" to="/movies">
          🎬 Movie Explorer
        </NavLink>
        <nav className="header__nav" aria-label="Основна навігація">
          <NavLink className="header__link" to="/movies">
            Фільми
          </NavLink>
          <NavLink className="header__link" to="/watchlist">
            Watchlist ({watchlistCount})
          </NavLink>
        </nav>
      </header>
      <main className="layout__content">
        <Outlet />
      </main>
    </div>
  );
}