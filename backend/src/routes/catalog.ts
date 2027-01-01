import { Hono } from "hono";
import { z } from "zod";
import { getSupabasePublic } from "../lib/supabase.js";

export const catalogRoutes = new Hono();

const paginationSchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(50).default(12),
  q: z.string().trim().max(100).optional(),
  language: z.enum(["en", "so"]).optional(),
  category: z.string().uuid().optional(),
});

function parsePagination(query: Record<string, string>) {
  return paginationSchema.safeParse(query);
}

catalogRoutes.get("/books", async (c) => {
  const parsed = parsePagination(c.req.query());
  if (!parsed.success) {
    return c.json({ error: { code: "INVALID_QUERY", message: "Check the page, limit, language, or category parameters." } }, 400);
  }

  const { page, limit, q, language, category } = parsed.data;
  const from = (page - 1) * limit;
  const to = from + limit - 1;

  let query = getSupabasePublic()
    .from("books")
    .select("id,title,subtitle,slug,description,language,cover_image_path,publication_year,page_count,estimated_read_minutes,authors(name),categories(name)", { count: "exact" })
    .eq("status", "published")
    .order("published_at", { ascending: false, nullsFirst: false })
    .range(from, to);

  if (q) query = query.ilike("title", `%${q}%`);
  if (language) query = query.eq("language", language);
  if (category) query = query.eq("category_id", category);

  const { data, error, count } = await query;
  if (error) {
    console.error("Catalog books query failed:", error);
    return c.json({ error: { code: "CATALOG_QUERY_FAILED", message: "Books could not be loaded." } }, 503);
  }

  return c.json({
    data: data ?? [],
    pagination: { page, limit, total: count ?? 0, pages: Math.ceil((count ?? 0) / limit) },
  });
});

catalogRoutes.get("/books/:slug", async (c) => {
  const slug = c.req.param("slug");
  const { data, error } = await getSupabasePublic()
    .from("books")
    .select("id,title,subtitle,slug,description,language,cover_image_path,publication_year,page_count,estimated_read_minutes,authors(name),categories(name),book_chapters(id,title,slug,chapter_number,content,estimated_read_minutes)")
    .eq("slug", slug)
    .eq("status", "published")
    .order("chapter_number", { referencedTable: "book_chapters", ascending: true })
    .maybeSingle();

  if (error) {
    console.error("Catalog book detail query failed:", error);
    return c.json({ error: { code: "CATALOG_QUERY_FAILED", message: "The book could not be loaded." } }, 503);
  }
  if (!data) return c.json({ error: { code: "BOOK_NOT_FOUND", message: "Book not found." } }, 404);
  return c.json({ data });
});

catalogRoutes.get("/blueprints", async (c) => {
  const parsed = parsePagination(c.req.query());
  if (!parsed.success) {
    return c.json({ error: { code: "INVALID_QUERY", message: "Check the page, limit, language, or category parameters." } }, 400);
  }

  const { page, limit, q, language, category } = parsed.data;
  const from = (page - 1) * limit;
  const to = from + limit - 1;

  let query = getSupabasePublic()
    .from("blueprints")
    .select("id,title,subtitle,slug,summary,language,cover_image_path,difficulty,estimated_read_minutes,categories(name)", { count: "exact" })
    .eq("status", "published")
    .order("published_at", { ascending: false, nullsFirst: false })
    .range(from, to);

  if (q) query = query.ilike("title", `%${q}%`);
  if (language) query = query.eq("language", language);
  if (category) query = query.eq("category_id", category);

  const { data, error, count } = await query;
  if (error) {
    console.error("Catalog blueprints query failed:", error);
    return c.json({ error: { code: "CATALOG_QUERY_FAILED", message: "Blueprints could not be loaded." } }, 503);
  }

  return c.json({
    data: data ?? [],
    pagination: { page, limit, total: count ?? 0, pages: Math.ceil((count ?? 0) / limit) },
  });
});

catalogRoutes.get("/blueprints/:slug", async (c) => {
  const slug = c.req.param("slug");
  const { data, error } = await getSupabasePublic()
    .from("blueprints")
    .select("id,title,subtitle,slug,summary,language,cover_image_path,difficulty,estimated_read_minutes,categories(name),blueprint_lessons(id,title,lesson_number,body,key_takeaways,exercise,estimated_read_minutes)")
    .eq("slug", slug)
    .eq("status", "published")
    .order("lesson_number", { referencedTable: "blueprint_lessons", ascending: true })
    .maybeSingle();

  if (error) {
    console.error("Catalog blueprint detail query failed:", error);
    return c.json({ error: { code: "CATALOG_QUERY_FAILED", message: "The blueprint could not be loaded." } }, 503);
  }
  if (!data) return c.json({ error: { code: "BLUEPRINT_NOT_FOUND", message: "Blueprint not found." } }, 404);
  return c.json({ data });
});

catalogRoutes.get("/categories", async (c) => {
  const requestedLanguage = c.req.query("language");
  const language = requestedLanguage === "en" || requestedLanguage === "so" ? requestedLanguage : undefined;
  if (requestedLanguage && !language) {
    return c.json({ error: { code: "INVALID_QUERY", message: "Language must be en or so." } }, 400);
  }

  let query = getSupabasePublic()
    .from("categories")
    .select("id,name,slug,description,language")
    .order("name", { ascending: true });

  if (language) query = query.eq("language", language);
  const { data, error } = await query;

  if (error) {
    console.error("Catalog categories query failed:", error);
    return c.json({ error: { code: "CATALOG_QUERY_FAILED", message: "Categories could not be loaded." } }, 503);
  }
  return c.json({ data: data ?? [] });
});
