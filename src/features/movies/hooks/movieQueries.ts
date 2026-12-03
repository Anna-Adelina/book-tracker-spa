import { queryOptions } from '@tanstack/react-query';
import { movieRepository } from '../api/movieRepository';
import { movieKeys } from './movieKeys';

export const movieDetailsQuery = (id: number) =>
  queryOptions({
    queryKey: movieKeys.details(id),
    queryFn: ({ signal }) => movieRepository.getById(id, signal),
  });