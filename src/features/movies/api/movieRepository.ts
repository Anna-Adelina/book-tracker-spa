import { request } from '../../../shared/api/httpClient';
import type { ApiMovieDetails, ApiMovieListItem, ApiPage } from './apiTypes';
import { toMovie, toMovieDetails } from './movieMapper';
import type { MovieDetails, MoviePage, MovieSort } from '../types';

const LANGUAGE = 'uk-UA';
const MAX_PAGE = 500; // TMDB не віддає сторінки далі 500

export interface GetMoviesParams {
  query?: string;
  genreId?: number;
  sort?: MovieSort;
  page?: number;
  signal?: AbortSignal;
}

export const movieRepository = {
  async getAll({
    query,
    genreId,
    sort = 'popularity.desc',
    page = 1,
    signal,
  }: GetMoviesParams = {}): Promise<MoviePage> {
    const safePage = Math.min(page, MAX_PAGE);
    const text = query?.trim();

    // є текст пошуку -> /search, немає -> /discover (там працюють жанр і сортування)
    const data = text
      ? await request<ApiPage<ApiMovieListItem>>('/search/movie', {
          params: { query: text, page: safePage, language: LANGUAGE },
          signal,
        })
      : await request<ApiPage<ApiMovieListItem>>('/discover/movie', {
          params: {
            sort_by: sort,
            with_genres: genreId,
            page: safePage,
            language: LANGUAGE,
            // без цього в топі за рейтингом будуть фільми з 1-2 голосами
            'vote_count.gte': sort === 'vote_average.desc' ? 200 : undefined,
          },
          signal,
        });

    return {
      movies: data.results.map(toMovie),
      page: data.page,
      totalPages: Math.min(data.total_pages, MAX_PAGE),
      totalResults: data.total_results,
    };
  },

  async getById(id: number, signal?: AbortSignal): Promise<MovieDetails> {
    const data = await request<ApiMovieDetails>(`/movie/${id}`, {
      params: { language: LANGUAGE },
      signal,
    });
    return toMovieDetails(data);
  },
};