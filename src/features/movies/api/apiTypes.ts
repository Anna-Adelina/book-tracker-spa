import type { Genre } from '../../genres/types';

export interface ApiMovieListItem {
  id: number;
  title: string;
  overview: string;
  poster_path: string | null;
  release_date: string;
  vote_average: number;
  vote_count: number;
  genre_ids: number[];
}

export interface ApiMovieDetails extends Omit<ApiMovieListItem, 'genre_ids'> {
  genres: Genre[];
  runtime: number | null;
  tagline: string;
}

export interface ApiPage<T> {
  page: number;
  results: T[];
  total_pages: number;
  total_results: number;
}

export interface ApiGenresResponse {
  genres: Genre[];
}