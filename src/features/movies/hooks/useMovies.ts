import { keepPreviousData, useQuery } from '@tanstack/react-query';
import { movieRepository, type GetMoviesParams } from '../api/movieRepository';
import { movieKeys } from './movieKeys';

export function useMovies(params: Omit<GetMoviesParams, 'signal'>) {
  return useQuery({
    queryKey: movieKeys.list(params),
    queryFn: ({ signal }) => movieRepository.getAll({ ...params, signal }),
    placeholderData: keepPreviousData, // при перемиканні сторінки стара лишається, поки вантажиться нова
  });
}