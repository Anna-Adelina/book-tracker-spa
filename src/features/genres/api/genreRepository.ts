import { request } from '../../../shared/api/httpClient';
import type { ApiGenresResponse } from '../../movies/api/apiTypes';
import type { Genre } from '../types';

export const genreRepository = {
  async getAll(signal?: AbortSignal): Promise<Genre[]> {
    const data = await request<ApiGenresResponse>('/genre/movie/list', {
      params: { language: 'uk-UA' },
      signal,
    });
    return data.genres;
  },
};