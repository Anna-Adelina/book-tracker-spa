import type { Genre } from '../../genres/types';
import { SORT_OPTIONS, type MovieFilters, type MovieSort } from '../types';

interface MovieFilterBarProps {
  filters: MovieFilters;
  genres: Genre[];
  onChange: (changes: Partial<MovieFilters>) => void;
}

export default function MovieFilterBar({ filters, genres, onChange }: MovieFilterBarProps) {
  // TMDB /search не вміє жанр і сортування, тому при пошуку вони вимкнені
  const searching = filters.query !== '';

  return (
    <div className="filters">
      <form
        className="filters__search"
        role="search"
        onSubmit={(e) => {
          e.preventDefault();
          const value = new FormData(e.currentTarget).get('query');
          onChange({ query: String(value ?? '').trim() });
        }}
      >
        <input
          key={filters.query}
          className="filters__input"
          name="query"
          type="search"
          defaultValue={filters.query}
          placeholder="Назва фільму"
          aria-label="Пошук фільму"
        />
        <button className="filters__btn" type="submit">
          Шукати
        </button>
      </form>

      <select
        className="filters__select"
        aria-label="Жанр"
        value={filters.genreId ?? ''}
        disabled={searching}
        onChange={(e) =>
          onChange({ genreId: e.target.value ? Number(e.target.value) : undefined })
        }
      >
        <option value="">Усі жанри</option>
        {genres.map((g) => (
          <option key={g.id} value={g.id}>
            {g.name}
          </option>
        ))}
      </select>

      <select
        className="filters__select"
        aria-label="Сортування"
        value={filters.sort}
        disabled={searching}
        onChange={(e) => onChange({ sort: e.target.value as MovieSort })}
      >
        {SORT_OPTIONS.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>

      <button
        className="filters__btn filters__btn--ghost"
        type="button"
        onClick={() => onChange({ query: '', genreId: undefined, sort: 'popularity.desc' })}
      >
        Скинути
      </button>

      {searching && (
        <p className="filters__hint">Під час пошуку жанр і сортування недоступні.</p>
      )}
    </div>
  );
}