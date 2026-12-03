import { useSearchParams } from 'react-router';
import { SORT_OPTIONS, type MovieFilters, type MovieSort } from '../types';

const DEFAULT_SORT: MovieSort = 'popularity.desc';

function toPositiveInt(value: string | null): number | undefined {
  const n = Number(value);
  return Number.isInteger(n) && n > 0 ? n : undefined;
}

export function useMovieFilters() {
  const [searchParams, setSearchParams] = useSearchParams();

  const sortParam = searchParams.get('sort');
  const filters: MovieFilters = {
    query: searchParams.get('query') ?? '',
    genreId: toPositiveInt(searchParams.get('genre')),
    sort: SORT_OPTIONS.find((o) => o.value === sortParam)?.value ?? DEFAULT_SORT,
    page: toPositiveInt(searchParams.get('page')) ?? 1,
  };

  // зміна фільтра скидає сторінку на 1, якщо page не передали явно
  function setFilters(changes: Partial<MovieFilters>) {
    const next = { ...filters, page: 1, ...changes };
    const params = new URLSearchParams();
    if (next.query) params.set('query', next.query);
    if (next.genreId) params.set('genre', String(next.genreId));
    if (next.sort !== DEFAULT_SORT) params.set('sort', next.sort);
    if (next.page > 1) params.set('page', String(next.page));
    setSearchParams(params);
  }

  return { filters, setFilters };
}