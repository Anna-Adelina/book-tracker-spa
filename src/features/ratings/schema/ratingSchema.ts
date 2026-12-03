import { z } from 'zod';

export const ratingSchema = z.object({
  // select віддає рядок, тому перевіряємо діапазон тут, а число робимо при відправці
  score: z.string().refine((v) => {
    const n = Number(v);
    return Number.isInteger(n) && n >= 1 && n <= 10;
  }, 'Оберіть оцінку від 1 до 10'),
  comment: z.string().trim().max(500, 'Коментар: не більше 500 символів'),
});

export type RatingFormValues = z.infer<typeof ratingSchema>;