import type { GetMoviesParams } from '../api/movieRepository';

export const movieKeys = {
  all: ['movies'] as const,
  list: (params: Omit<GetMoviesParams, 'signal'>) => ['movies', 'list', params] as const,
  details: (id: number) => ['movies', 'details', id] as const,
};