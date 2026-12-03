import { useWatchlistStore } from '../store/watchlistStore';

export default function WatchlistButton({ movieId }: { movieId: number }) {
  const inList = useWatchlistStore((s) => s.entries.some((e) => e.movieId === movieId));
  const add = useWatchlistStore((s) => s.add);
  const remove = useWatchlistStore((s) => s.remove);

  return (
    <button
      className={`watchlist-btn${inList ? ' watchlist-btn--active' : ''}`}
      type="button"
      aria-pressed={inList}
      onClick={() => (inList ? remove(movieId) : add(movieId))}
    >
      {inList ? '✓ У watchlist' : '+ Додати у watchlist'}
    </button>
  );
}