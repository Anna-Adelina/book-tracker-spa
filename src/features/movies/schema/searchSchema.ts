import { z } from 'zod';

export const searchSchema = z.object({
  query: z.string().trim().max(100, 'Не більше 100 символів'),
});

export type SearchFormValues = z.infer<typeof searchSchema>;