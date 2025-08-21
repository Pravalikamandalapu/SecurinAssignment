import { z } from 'zod';

export const paginateSchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(10)
});

export const searchSchema = z.object({
  title: z.string().trim().optional(),
  cuisine: z.string().trim().optional(),
  calories: z.string().trim().optional(),
  total_time: z.string().trim().optional(),
  rating: z.string().trim().optional()
});
