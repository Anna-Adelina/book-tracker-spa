import { useQuery } from '@tanstack/react-query';
import { genreRepository } from '../api/genreRepository';

export function useGenres() {
  return useQuery({
    queryKey: ['genres'],
    queryFn: ({ signal }) => genreRepository.getAll(signal),
    staleTime: Infinity, // жанри майже не змінюються
  });
}