import { request } from '../../../shared/api/httpClient';

interface GuestSessionResponse {
  success: boolean;
  guest_session_id: string;
  expires_at: string;
}

interface StatusResponse {
  success: boolean;
  status_code: number;
  status_message: string;
}

export const ratingRepository = {
  async createGuestSession(signal?: AbortSignal): Promise<string> {
    const data = await request<GuestSessionResponse>('/authentication/guest_session/new', {
      auth: 'apiKey',
      signal,
    });
    return data.guest_session_id;
  },

  rate(movieId: number, score: number, guestSessionId: string, signal?: AbortSignal) {
    return request<StatusResponse>(`/movie/${movieId}/rating`, {
      method: 'POST',
      auth: 'apiKey',
      params: { guest_session_id: guestSessionId },
      body: { value: score },
      signal,
    });
  },
};