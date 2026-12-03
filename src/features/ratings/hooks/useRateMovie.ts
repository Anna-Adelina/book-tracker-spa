import { useMutation } from '@tanstack/react-query';
import { ratingRepository } from '../api/ratingRepository';
import { useRatingsStore } from '../store/ratingsStore';

interface RateVariables {
  movieId: number;
  score: number;
  comment: string;
}

export function useRateMovie() {
  return useMutation({
    mutationFn: async ({ movieId, score }: RateVariables) => {
      const { guestSessionId, setGuestSessionId } = useRatingsStore.getState();
      let sessionId = guestSessionId;
      if (!sessionId) {
        // сесія створюється один раз і далі береться зі store
        sessionId = await ratingRepository.createGuestSession();
        setGuestSessionId(sessionId);
      }
      return ratingRepository.rate(movieId, score, sessionId);
    },
    // оцінку локально фіксуємо лише після успіху сервера
    onSuccess: (_data, { movieId, score, comment }) => {
      useRatingsStore.getState().saveRating(movieId, { score, comment });
    },
  });
}