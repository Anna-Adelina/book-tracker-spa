import { Link, useLocation, useParams } from 'react-router';
import { getErrorMessage } from '../../../shared/api/errorMessage';
import StatusMessage from '../../../shared/components/StatusMessage';
import WatchlistButton from '../../watchlist/components/WatchlistButton';
import { useMovieDetails } from '../hooks/useMovieDetails';
import RatingForm from '../../ratings/components/RatingForm';

function formatRuntime(minutes: number | null): string | null {
  if (!minutes) return null;
  return `${Math.floor(minutes / 60)} год ${minutes % 60} хв`;
}

export default function MovieDetailsPage() {
  const { movieId } = useParams();
  const location = useLocation();
  const id = Number(movieId);
  const movie = useMovieDetails(id);

  // повертаємось у список з тими ж фільтрами, з яких прийшли
  const from = (location.state as { from?: string } | null)?.from ?? '/movies';

  if (!Number.isInteger(id) || id <= 0) {
    return <StatusMessage variant="error" message="Некоректний ідентифікатор фільму." />;
  }
  if (movie.isPending) {
    return <StatusMessage variant="loading" message="Завантажуємо фільм…" />;
  }
  if (movie.isError) {
    return (
      <StatusMessage
        variant="error"
        message={getErrorMessage(movie.error)}
        onRetry={() => void movie.refetch()}
      />
    );
  }

  const m = movie.data;
  const meta = [m.year, formatRuntime(m.runtimeMinutes), `⭐ ${m.rating.toFixed(1)} (${m.votes})`]
    .filter(Boolean)
    .join(' · ');

  return (
    <article className="movie-details">
      <Link className="movie-details__back" to={from}>
        ← Назад
      </Link>
      <div className="movie-details__body">
        {m.posterUrl ? (
          <img
            className="movie-details__poster"
            src={m.posterUrl}
            alt={`Постер фільму ${m.title}`}
          />
        ) : (
          <div className="movie-details__poster movie-details__poster--empty">Немає постера</div>
        )}
        <div className="movie-details__info">
          <h1 className="movie-details__title">{m.title}</h1>
          {m.tagline && <p className="movie-details__tagline">{m.tagline}</p>}
          <p className="movie-details__meta">{meta}</p>
          <ul className="movie-details__genres">
            {m.genres.map((g) => (
              <li key={g.id}>
                <Link className="chip" to={`/movies?genre=${g.id}`}>
                  {g.name}
                </Link>
              </li>
            ))}
          </ul>
          <p>{m.overview || 'Опис відсутній.'}</p>
          <WatchlistButton movieId={m.id} />
          <RatingForm key={m.id} movieId={m.id} />
        </div>
      </div>
    </article>
  );
}