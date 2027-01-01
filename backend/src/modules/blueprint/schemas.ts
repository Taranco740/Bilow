import { z } from "zod";
import { contentLanguageSchema } from "../library/schemas.js";

export const blueprintListQuerySchema = z.object({
  language: contentLanguageSchema.optional(),
  category: z.string().trim().min(1).max(80).optional(),
  search: z.string().trim().min(1).max(120).optional(),
  page: z.coerce.number().int().min(1).default(1),
  pageSize: z.coerce.number().int().min(1).max(50).default(20),
});

export const blueprintLessonSchema = z.object({
  id: z.string().uuid(),
  blueprintId: z.string().uuid(),
  title: z.string().min(1).max(240),
  position: z.number().int().positive(),
  body: z.string(),
  keyTakeaways: z.array(z.string().min(1).max(500)).max(20),
  exercise: z.string().max(3000).nullable(),
});

export const blueprintSummarySchema = z.object({
  id: z.string().uuid(),
  slug: z.string().min(1).max(180),
  title: z.string().min(1).max(240),
  summary: z.string().max(5000),
  language: contentLanguageSchema,
  category: z.string().max(80).nullable(),
  linkedBookId: z.string().uuid().nullable(),
  estimatedMinutes: z.number().int().positive(),
});

export type BlueprintSummary = z.infer<typeof blueprintSummarySchema>;
export type BlueprintLesson = z.infer<typeof blueprintLessonSchema>;