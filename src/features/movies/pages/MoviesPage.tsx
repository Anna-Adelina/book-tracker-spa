import { useGenres } from '../../genres/hooks/useGenres';
import { getErrorMessage } from '../../../shared/api/errorMessage';
import Pagination from '../../../shared/components/Pagination';
import StatusMessage from '../../../shared/components/StatusMessage';
import MovieCard from '../components/MovieCard';
import MovieFilterBar from '../components/MovieFilterBar';
import { useMovieFilters } from '../hooks/useMovieFilters';
import { useMovies } from '../hooks/useMovies';

export default function MoviesPage() {
  const { filters, setFilters } = useMovieFilters();
  const genres = useGenres();
  const movies = useMovies({
    query: filters.query,
    genreId: filters.genreId,
    sort: filters.sort,
    page: filters.page,
  });

  return (
    <section className="movies-page">
      <h1>Фільми</h1>

      <MovieFilterBar filters={filters} genres={genres.data ?? []} onChange={setFilters} />

      {movies.isPending ? (
        <StatusMessage variant="loading" message="Завантажуємо фільми…" />
      ) : movies.isError ? (
        <StatusMessage
          variant="error"
          message={getErrorMessage(movies.error)}
          onRetry={() => void movies.refetch()}
        />
      ) : movies.data.movies.length === 0 ? (
        <StatusMessage variant="empty" message="Нічого не знайдено. Спробуйте інший запит." />
      ) : (
        <>
          <ul className="movie-grid" data-loading={movies.isPlaceholderData}>
            {movies.data.movies.map((movie) => (
              <li key={movie.id}>
                <MovieCard movie={movie} />
              </li>
            ))}
          </ul>
          <Pagination
            page={filters.page}
            totalPages={movies.data.totalPages}
            disabled={movies.isPlaceholderData}
            onChange={(page) => setFilters({ page })}
          />
        </>
      )}
    </section>
  );
}