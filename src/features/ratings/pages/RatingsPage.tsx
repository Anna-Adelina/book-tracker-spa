import { useQueries } from '@tanstack/react-query';
import { Link } from 'react-router';
import { getErrorMessage } from '../../../shared/api/errorMessage';
import StatusMessage from '../../../shared/components/StatusMessage';
import MovieCard from '../../movies/components/MovieCard';
import { movieDetailsQuery } from '../../movies/hooks/movieQueries';
import { useRatingsStore } from '../store/ratingsStore';

export default function RatingsPage() {
  const ratings = useRatingsStore((s) => s.ratings);
  const removeRating = useRatingsStore((s) => s.removeRating);

  const items = Object.entries(ratings)
    .map(([id, r]) => ({ movieId: Number(id), ...r }))
    .sort((a, b) => b.ratedAt - a.ratedAt); // нові зверху

  // дані фільмів беремо з кешу Query, у store лежать лише id та оцінка
  const results = useQueries({ queries: items.map((i) => movieDetailsQuery(i.movieId)) });

  return (
    <section>
      <h1>Мої оцінки</h1>

      {items.length === 0 ? (
        <>
          <StatusMessage variant="empty" message="Ви ще не оцінили жодного фільму." />
          <p className="status">
            <Link to="/movies">Перейти до каталогу</Link>
          </p>
        </>
      ) : (
        <ul className="movie-grid">
          {items.map((item, i) => {
            const q = results[i];
            return (
              <li key={item.movieId} className="rating-item">
                {q.isPending ? (
                  <StatusMessage variant="loading" message="Завантаження…" />
                ) : q.isError ? (
                  <StatusMessage
                    variant="error"
                    message={getErrorMessage(q.error)}
                    onRetry={() => void q.refetch()}
                  />
                ) : (
                  <MovieCard movie={q.data} />
                )}
                <p className="rating-item__score">
                  Моя оцінка: <strong>{item.score}/10</strong>
                </p>
                {item.comment && <p className="rating-item__comment">{item.comment}</p>}
                <div className="rating-item__actions">
                  <time dateTime={new Date(item.ratedAt).toISOString()}>
                    {new Date(item.ratedAt).toLocaleDateString('uk-UA')}
                  </time>
                  <button
                    className="rating-item__remove"
                    type="button"
                    onClick={() => removeRating(item.movieId)}
                  >
                    Прибрати
                  </button>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}