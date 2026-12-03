import type { ApiMovieDetails, ApiMovieListItem } from './apiTypes';
import type { Movie, MovieDetails } from '../types';

const IMAGE_BASE = 'https://image.tmdb.org/t/p/w500';

function toYear(date: string): number | null {
  const year = Number(date?.slice(0, 4));
  return year > 0 ? year : null;
}

function toPosterUrl(path: string | null): string | null {
  return path ? `${IMAGE_BASE}${path}` : null;
}

// API -> UI
export function toMovie(m: ApiMovieListItem): Movie {
  return {
    id: m.id,
    title: m.title,
    overview: m.overview,
    posterUrl: toPosterUrl(m.poster_path),
    year: toYear(m.release_date),
    rating: m.vote_average,
    votes: m.vote_count,
    genreIds: m.genre_ids,
  };
}

export function toMovieDetails(m: ApiMovieDetails): MovieDetails {
  return {
    id: m.id,
    title: m.title,
    overview: m.overview,
    posterUrl: toPosterUrl(m.poster_path),
    year: toYear(m.release_date),
    rating: m.vote_average,
    votes: m.vote_count,
    genres: m.genres,
    runtimeMinutes: m.runtime,
    tagline: m.tagline,
  };
}