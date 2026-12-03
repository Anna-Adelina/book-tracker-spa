import { Navigate, Route, Routes } from 'react-router';
import AppLayout from './AppLayout';
import MoviesPage from '../features/movies/pages/MoviesPage';
import MovieDetailsPage from '../features/movies/pages/MovieDetailsPage';
import WatchlistPage from '../features/watchlist/pages/WatchlistPage';
import RatingsPage from '../features/ratings/pages/RatingsPage';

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