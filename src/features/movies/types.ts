import type { Genre } from '../genres/types';

export interface Movie {
  id: number;
  title: string;
  overview: string;
  posterUrl: string | null;
  year: number | null;
  rating: number;
  votes: number;
  genreIds: number[];
}

export interface MovieDetails extends Omit<Movie, 'genreIds'> {
  genres: Genre[];
  runtimeMinutes: number | null;
  tagline: string;
}

export interface MoviePage {
  movies: Movie[];
  page: number;
  totalPages: number;
  totalResults: number;
}

export type MovieSort =
  | 'popularity.desc'
  | 'vote_average.desc'
  | 'primary_release_date.desc'
  | 'title.asc';