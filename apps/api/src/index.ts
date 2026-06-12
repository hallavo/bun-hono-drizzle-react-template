import { env } from "@repo/shared/env";
import { Hono } from "hono";
import { tasksRoutes } from "./routes/tasks.js";

const app = new Hono();

const routes = app.route("/api/tasks", tasksRoutes);

export type AppType = typeof routes;

Bun.serve({
	fetch: app.fetch,
	port: env.API_PORT,
});

console.log(`API running on http://localhost:${env.API_PORT}`);
