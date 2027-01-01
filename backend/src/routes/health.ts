import { Hono } from "hono";

export const healthRoutes = new Hono();

healthRoutes.get("/", (c) => {
  return c.json({
    status: "ok",
    service: "bilow-api",
    timestamp: new Date().toISOString(),
  });
});

healthRoutes.get("/ready", (c) => {
  return c.json({
    status: "ready",
    service: "bilow-api",
    checks: {
      api: "ok",
      database: "not_configured",
    },
  });
});