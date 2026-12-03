import { Navigate, Route, Routes } from 'react-router';
import AppLayout from './AppLayout';
import MoviesPage from '../features/movies/pages/MoviesPage';

export default function App() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route index element={<Navigate to="/movies" replace />} />
        <Route path="movies" element={<MoviesPage />} />
        <Route path="*" element={<p>Сторінку не знайдено</p>} />
      </Route>
    </Routes>
  );
}