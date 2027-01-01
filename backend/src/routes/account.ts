import { Hono, type Context } from "hono";
import { z } from "zod";
import { getSupabaseForUser, getSupabasePublic } from "../lib/supabase.js";

export const accountRoutes = new Hono();

async function getUserContext(c: Context) {
  const header = c.req.header("Authorization");
  const token = header?.startsWith("Bearer ") ? header.slice(7).trim() : "";
  if (!token) return { response: c.json({ error: { code: "UNAUTHORIZED", message: "A valid bearer token is required." } }, 401) };

  const { data, error } = await getSupabasePublic().auth.getUser(token);
  if (error || !data.user) {
    return { response: c.json({ error: { code: "UNAUTHORIZED", message: "Your session is invalid or has expired." } }, 401) };
  }

  return { user: data.user, db: getSupabaseForUser(token) };
}

const profileSchema = z.object({
  display_name: z.string().trim().min(1).max(80).nullable().optional(),
  avatar_url: z.string().url().max(2048).nullable().optional(),
  preferred_language: z.enum(["en", "so"]).optional(),
}).strict();

const librarySchema = z.object({ book_id: z.string().uuid() }).strict();

const progressSchema = z.object({
  book_id: z.string().uuid().nullable().optional(),
  chapter_id: z.string().uuid().nullable().optional(),
  blueprint_id: z.string().uuid().nullable().optional(),
  lesson_id: z.string().uuid().nullable().optional(),
  progress_percent: z.number().min(0).max(100),
  last_position: z.record(z.unknown()).default({}),
}).strict().refine((value) => Boolean(value.book_id || value.chapter_id || value.blueprint_id || value.lesson_id), {
  message: "A book, chapter, blueprint, or lesson is required.",
});

const bookmarkSchema = z.object({
  book_id: z.string().uuid().nullable().optional(),
  chapter_id: z.string().uuid().nullable().optional(),
  blueprint_id: z.string().uuid().nullable().optional(),
  lesson_id: z.string().uuid().nullable().optional(),
  label: z.string().trim().max(120).nullable().optional(),
  note: z.string().trim().max(2000).nullable().optional(),
  position: z.record(z.unknown()).default({}),
}).strict().refine((value) => Boolean(value.book_id || value.chapter_id || value.blueprint_id || value.lesson_id), {
  message: "A book, chapter, blueprint, or lesson is required.",
});

accountRoutes.get("/me", async (c) => {
  const auth = await getUserContext(c);
  if ("response" in auth) return auth.response;

  const { data, error } = await auth.db.from("profiles")
    .select("id,display_name,avatar_url,preferred_language,created_at,updated_at")
    .eq("id", auth.user.id)
    .maybeSingle();

  if (error) {
    console.error("Profile read failed:", error);
    return c.json({ error: { code: "PROFILE_READ_FAILED", message: "Your profile could not be loaded." } }, 503);
  }
  return c.json({ data: { user: { id: auth.user.id, email: auth.user.email }, profile: data } });
});

accountRoutes.patch("/me", async (c) => {
  const auth = await getUserContext(c);
  if ("response" in auth) return auth.response;

  const body = profileSchema.safeParse(await c.req.json().catch(() => null));
  if (!body.success || Object.keys(body.data ?? {}).length === 0) {
    return c.json({ error: { code: "INVALID_PROFILE", message: "Provide at least one valid profile field." } }, 400);
  }

  const { data, error } = await auth.db.from("profiles")
    .update(body.data)
    .eq("id", auth.user.id)
    .select("id,display_name,avatar_url,preferred_language,created_at,updated_at")
    .maybeSingle();

  if (error) {
    console.error("Profile update failed:", error);
    return c.json({ error: { code: "PROFILE_UPDATE_FAILED", message: "Your profile could not be updated." } }, 503);
  }
  if (!data) return c.json({ error: { code: "PROFILE_NOT_FOUND", message: "Your profile has not been created yet." } }, 404);
  return c.json({ data });
});

accountRoutes.get("/library", async (c) => {
  const auth = await getUserContext(c);
  if ("response" in auth) return auth.response;

  const { data, error } = await auth.db.from("user_library")
    .select("added_at,books(id,title,subtitle,slug,description,language,cover_image_path,publication_year,authors(name),categories(name))")
    .order("added_at", { ascending: false });

  if (error) {
    console.error("Library read failed:", error);
    return c.json({ error: { code: "LIBRARY_READ_FAILED", message: "Your library could not be loaded." } }, 503);
  }
  return c.json({ data: data ?? [] });
});

accountRoutes.post("/library", async (c) => {
  const auth = await getUserContext(c);
  if ("response" in auth) return auth.response;

  const body = librarySchema.safeParse(await c.req.json().catch(() => null));
  if (!body.success) return c.json({ error: { code: "INVALID_BOOK", message: "Provide a valid book_id." } }, 400);

  const { data: book, error: bookError } = await auth.db.from("books")
    .select("id").eq("id", body.data.book_id).eq("status", "published").maybeSingle();
  if (bookError) return c.json({ error: { code: "BOOK_LOOKUP_FAILED", message: "The book could not be checked." } }, 503);
  if (!book) return c.json({ error: { code: "BOOK_NOT_FOUND", message: "Published book not found." } }, 404);

  const { data, error } = await auth.db.from("user_library")
    .insert({ user_id: auth.user.id, book_id: book.id })
    .select("user_id,book_id,added_at").single();

  if (error?.code === "23505") return c.json({ data: { book_id: book.id, already_saved: true } });
  if (error) {
    console.error("Library save failed:", error);
    return c.json({ error: { code: "LIBRARY_SAVE_FAILED", message: "The book could not be saved." } }, 503);
  }
  return c.json({ data }, 201);
});

accountRoutes.delete("/library/:bookId", async (c) => {
  const auth = await getUserContext(c);
  if ("response" in auth) return auth.response;
  const bookId = z.string().uuid().safeParse(c.req.param("bookId"));
  if (!bookId.success) return c.json({ error: { code: "INVALID_BOOK", message: "A valid book ID is required." } }, 400);

  const { error } = await auth.db.from("user_library")
    .delete().eq("user_id", auth.user.id).eq("book_id", bookId.data);
  if (error) {
    console.error("Library remove failed:", error);
    return c.json({ error: { code: "LIBRARY_REMOVE_FAILED", message: "The book could not be removed." } }, 503);
  }
  return c.json({ data: { removed: true } });
});

accountRoutes.get("/bookmarks", async (c) => {
  const auth = await getUserContext(c);
  if ("response" in auth) return auth.response;
  const { data, error } = await auth.db.from("bookmarks")
    .select("id,book_id,chapter_id,blueprint_id,lesson_id,label,position,note,created_at")
    .order("created_at", { ascending: false }).limit(100);
  if (error) {
    console.error("Bookmarks read failed:", error);
    return c.json({ error: { code: "BOOKMARKS_READ_FAILED", message: "Bookmarks could not be loaded." } }, 503);
  }
  return c.json({ data: data ?? [] });
});

accountRoutes.post("/bookmarks", async (c) => {
  const auth = await getUserContext(c);
  if ("response" in auth) return auth.response;
  const body = bookmarkSchema.safeParse(await c.req.json().catch(() => null));
  if (!body.success) return c.json({ error: { code: "INVALID_BOOKMARK", message: "Provide a valid content ID and bookmark details." } }, 400);

  const { data, error } = await auth.db.from("bookmarks")
    .insert({ ...body.data, user_id: auth.user.id })
    .select("id,book_id,chapter_id,blueprint_id,lesson_id,label,position,note,created_at").single();
  if (error) {
    console.error("Bookmark create failed:", error);
    return c.json({ error: { code: "BOOKMARK_CREATE_FAILED", message: "The bookmark could not be saved." } }, 503);
  }
  return c.json({ data }, 201);
});

accountRoutes.delete("/bookmarks/:bookmarkId", async (c) => {
  const auth = await getUserContext(c);
  if ("response" in auth) return auth.response;
  const id = z.string().uuid().safeParse(c.req.param("bookmarkId"));
  if (!id.success) return c.json({ error: { code: "INVALID_BOOKMARK", message: "A valid bookmark ID is required." } }, 400);

  const { error } = await auth.db.from("bookmarks")
    .delete().eq("id", id.data).eq("user_id", auth.user.id);
  if (error) {
    console.error("Bookmark remove failed:", error);
    return c.json({ error: { code: "BOOKMARK_REMOVE_FAILED", message: "The bookmark could not be removed." } }, 503);
  }
  return c.json({ data: { removed: true } });
});

accountRoutes.get("/progress", async (c) => {
  const auth = await getUserContext(c);
  if ("response" in auth) return auth.response;
  const { data, error } = await auth.db.from("reading_progress")
    .select("id,book_id,chapter_id,blueprint_id,lesson_id,progress_percent,last_position,completed_at,last_read_at,updated_at")
    .order("last_read_at", { ascending: false }).limit(100);
  if (error) {
    console.error("Reading progress read failed:", error);
    return c.json({ error: { code: "PROGRESS_READ_FAILED", message: "Reading progress could not be loaded." } }, 503);
  }
  return c.json({ data: data ?? [] });
});

accountRoutes.post("/progress", async (c) => {
  const auth = await getUserContext(c);
  if ("response" in auth) return auth.response;
  const body = progressSchema.safeParse(await c.req.json().catch(() => null));
  if (!body.success) return c.json({ error: { code: "INVALID_PROGRESS", message: "Provide a valid content ID and progress percentage." } }, 400);

  const payload = {
    ...body.data,
    user_id: auth.user.id,
    completed_at: body.data.progress_percent === 100 ? new Date().toISOString() : null,
    last_read_at: new Date().toISOString(),
  };
  const { data, error } = await auth.db.from("reading_progress")
    .insert(payload)
    .select("id,book_id,chapter_id,blueprint_id,lesson_id,progress_percent,last_position,completed_at,last_read_at").single();

  if (error) {
    console.error("Reading progress save failed:", error);
    return c.json({ error: { code: "PROGRESS_SAVE_FAILED", message: "Reading progress could not be saved." } }, 503);
  }
  return c.json({ data }, 201);
});
