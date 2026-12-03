import { HttpError } from './httpClient';

export function getErrorMessage(error: unknown): string {
  if (error instanceof HttpError) {
    if (error.status === 401) return 'Ключ або токен TMDB недійсний. Перевірте .env';
    if (error.status === 404) return 'Нічого не знайдено (404).';
    if (error.status === 429) return 'Забагато запитів. Спробуйте за хвилину.';
    return error.message;
  }
  if (error instanceof TypeError) return "Немає з'єднання з інтернетом.";
  if (error instanceof Error) return error.message;
  return 'Невідома помилка';
}