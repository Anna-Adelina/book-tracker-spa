import { NavLink, Outlet } from 'react-router';

export default function AppLayout() {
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
        </nav>
      </header>
      <main className="layout__content">
        <Outlet />
      </main>
    </div>
  );
}