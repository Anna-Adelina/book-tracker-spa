import { lazy } from 'react';
import { Navigate, Route, Routes } from 'react-router';
import AppLayout from './AppLayout';
import MoviesPage from '../features/movies/pages/MoviesPage';

const MovieDetailsPage = lazy(() => import('../features/movies/pages/MovieDetailsPage'));
const WatchlistPage = lazy(() => import('../features/watchlist/pages/WatchlistPage'));
const RatingsPage = lazy(() => import('../features/ratings/pages/RatingsPage'));

export default function App() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route index element={<Navigate to="/movies" replace />} />
        <Route path="movies" element={<MoviesPage />} />
        <Route path="movies/:movieId" element={<MovieDetailsPage />} />
        <Route path="watchlist" element={<WatchlistPage />} />
        <Route path="ratings" element={<RatingsPage />} />
        <Route path="*" element={<p>Сторінку не знайдено</p>} />
      </Route>
    </Routes>
  );
}