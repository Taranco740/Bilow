import { Hono } from "hono";
import { isSupabaseConfigured, getSupabaseAdmin } from "../lib/supabase.js";

export const supabaseRoutes = new Hono();

supabaseRoutes.get("/", async (c) => {
  if (!isSupabaseConfigured()) {
    return c.json({
      status: "not_configured",
      message: "Supabase environment variables have not been configured.",
    }, 503);
  }

  try {
    const { error } = await getSupabaseAdmin()
      .from("categories")
      .select("id", { head: true, count: "exact" });

    if (error) throw error;

    return c.json({
      status: "connected",
      service: "supabase",
      database: "reachable",
    });
  } catch (error) {
    console.error("Supabase readiness check failed:", error);
    return c.json({
      status: "error",
      service: "supabase",
      message: "Supabase could not be reached with the configured credentials.",
    }, 503);
  }
});
