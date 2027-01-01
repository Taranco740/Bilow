import { z } from "zod";

export const contentLanguageSchema = z.enum(["en", "so"]);

export const bookListQuerySchema = z.object({
  language: contentLanguageSchema.optional(),
  category: z.string().trim().min(1).max(80).optional(),
  search: z.string().trim().min(1).max(120).optional(),
  page: z.coerce.number().int().min(1).default(1),
  pageSize: z.coerce.number().int().min(1).max(50).default(20),
});

export const bookSummarySchema = z.object({
  id: z.string().uuid(),
  slug: z.string().min(1).max(180),
  title: z.string().min(1).max(240),
  author: z.string().min(1).max(180),
  description: z.string().max(4000).nullable(),
  language: contentLanguageSchema,
  coverUrl: z.string().url().nullable(),
  category: z.string().max(80).nullable(),
  estimatedMinutes: z.number().int().positive().nullable(),
});

export const chapterSchema = z.object({
  id: z.string().uuid(),
  bookId: z.string().uuid(),
  title: z.string().min(1).max(240),
  chapterNumber: z.number().int().positive(),
  content: z.string(),
});

export type BookListQuery = z.infer<typeof bookListQuerySchema>;
export type BookSummary = z.infer<typeof bookSummarySchema>;
export type BookChapter = z.infer<typeof chapterSchema>;