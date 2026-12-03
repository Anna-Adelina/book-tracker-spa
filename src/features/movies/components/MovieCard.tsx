import { Link, useLocation } from 'react-router';
import type { Movie } from '../types';

type MovieCardData = Pick<Movie, 'id' | 'title' | 'posterUrl' | 'year' | 'rating'>;

export default function MovieCard({ movie }: { movie: MovieCardData }) {
  const location = useLocation();

  return (
    <article className="movie-card">
      <Link
        className="movie-card__link"
        to={`/movies/${movie.id}`}
        state={{ from: `${location.pathname}${location.search}` }}
      >
        {movie.posterUrl ? (
          <img
            className="movie-card__poster"
            src={movie.posterUrl}
            alt={`Постер фільму ${movie.title}`}
            loading="lazy"
          />
        ) : (
          <div className="movie-card__poster movie-card__poster--empty">Немає постера</div>
        )}
        <h3 className="movie-card__title">{movie.title}</h3>
      </Link>
      <p className="movie-card__meta">
        {movie.year ?? '—'} · ⭐ {movie.rating.toFixed(1)}
      </p>
    </article>
  );
}