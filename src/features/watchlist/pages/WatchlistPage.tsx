import { useQueries } from '@tanstack/react-query';
import { Link } from 'react-router';
import { getErrorMessage } from '../../../shared/api/errorMessage';
import StatusMessage from '../../../shared/components/StatusMessage';
import MovieCard from '../../movies/components/MovieCard';
import { movieDetailsQuery } from '../../movies/hooks/movieQueries';
import { useWatchlistStore } from '../store/watchlistStore';

export default function WatchlistPage() {
  const entries = useWatchlistStore((s) => s.entries);
  const remove = useWatchlistStore((s) => s.remove);
  const toggleWatched = useWatchlistStore((s) => s.toggleWatched);

  // по одному запиту на кожен фільм; повторні відкриття беруться з кешу
  const results = useQueries({
    queries: entries.map((e) => movieDetailsQuery(e.movieId)),
  });

  return (
    <section>
      <h1>Мій watchlist</h1>

      {entries.length === 0 ? (
        <>
          <StatusMessage variant="empty" message="Watchlist порожній." />
          <p className="status">
            <Link to="/movies">Перейти до каталогу</Link>
          </p>
        </>
      ) : (
        <ul className="movie-grid">
          {entries.map((entry, i) => {
            const q = results[i];
            return (
              <li key={entry.movieId} className="watchlist-item">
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
                <div className="watchlist-item__actions">
                  <label>
                    <input
                      type="checkbox"
                      checked={entry.watched}
                      onChange={() => toggleWatched(entry.movieId)}
                    />{' '}
                    Переглянуто
                  </label>
                  <button
                    className="watchlist-item__remove"
                    type="button"
                    onClick={() => remove(entry.movieId)}
                  >
                    Видалити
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