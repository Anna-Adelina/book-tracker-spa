import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import type { Genre } from '../../genres/types';
import { searchSchema, type SearchFormValues } from '../schema/searchSchema';
import { SORT_OPTIONS, type MovieFilters, type MovieSort } from '../types';

interface MovieFilterBarProps {
  filters: MovieFilters;
  genres: Genre[];
  onChange: (changes: Partial<MovieFilters>) => void;
}

export default function MovieFilterBar({ filters, genres, onChange }: MovieFilterBarProps) {
  // TMDB /search не вміє жанр і сортування, тому при пошуку вони вимкнені
  const searching = filters.query !== '';

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<SearchFormValues>({
    resolver: zodResolver(searchSchema),
    values: { query: filters.query }, // поле синхронізується з URL (назад, «Скинути»)
  });

  return (
    <div className="filters">
      <form
        className="filters__search"
        role="search"
        noValidate
        onSubmit={handleSubmit((v) => onChange({ query: v.query }))}
      >
        <input
          className="filters__input"
          type="search"
          placeholder="Назва фільму"
          aria-label="Пошук фільму"
          aria-invalid={errors.query ? 'true' : 'false'}
          {...register('query')}
        />
        <button className="filters__btn" type="submit">
          Шукати
        </button>
        {errors.query && (
          <p className="filters__error" role="alert">
            {errors.query.message}
          </p>
        )}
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