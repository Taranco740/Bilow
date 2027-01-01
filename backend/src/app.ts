import { Hono } from "hono";
import { cors } from "hono/cors";
import { HTTPException } from "hono/http-exception";
import { env } from "./config/env.js";
import { requestId } from "./middleware/request-id.js";
import { healthRoutes } from "./routes/health.js";
import { supabaseRoutes } from "./routes/supabase.js";
import { catalogRoutes } from "./routes/catalog.js";
import { accountRoutes } from "./routes/account.js";

type Variables = {
  requestId: string;
};

export const app = new Hono<{ Variables: Variables }>();

app.use("*", requestId);
app.use(
  "*",
  cors({
    origin: env.APP_ORIGIN,
    allowMethods: ["GET", "POST", "PATCH", "DELETE", "OPTIONS"],
    allowHeaders: ["Content-Type", "Authorization", "X-Request-Id"],
    exposeHeaders: ["X-Request-Id"],
    maxAge: 600,
  }),
);

app.get("/", (c) =>
  c.json({
    name: "Bilow API",
    description: "Read deeply. Understand better.",
    version: "0.1.0",
    docs: "API documentation will be added as endpoints are implemented.",
  }),
);

app.route("/health", healthRoutes);
app.route("/health/supabase", supabaseRoutes);
app.route(env.API_BASE_PATH, catalogRoutes);
app.route(env.API_BASE_PATH, accountRoutes);
app.route(env.API_BASE_PATH, new Hono().get("/", (c) =>
  c.json({
    name: "Bilow API",
    version: "0.1.0",
    modules: ["health", "catalog", "account"],
    endpoints: ["/books", "/books/:slug", "/blueprints", "/blueprints/:slug", "/categories", "/me", "/library", "/bookmarks", "/progress"],
  }),
));

app.notFound((c) =>
  c.json(
    {
      error: {
        code: "NOT_FOUND",
        message: "The requested API route was not found.",
        requestId: c.get("requestId"),
      },
    },
    404,
  ),
);

app.onError((error, c) => {
  if (error instanceof HTTPException) {
    return c.json(
      {
        error: {
          code: "HTTP_ERROR",
          message: error.message,
          requestId: c.get("requestId"),
        },
      },
      error.status,
    );
  }

  console.error("Unhandled API error", {
    requestId: c.get("requestId"),
    error,
  });

  return c.json(
    {
      error: {
        code: "INTERNAL_SERVER_ERROR",
        message: "An unexpected error occurred.",
        requestId: c.get("requestId"),
      },
    },
    500,
  );
});