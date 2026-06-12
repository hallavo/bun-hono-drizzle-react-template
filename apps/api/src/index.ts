import { env } from "@repo/shared/env";
import { Hono } from "hono";

const app = new Hono();

const routes = app;

export type AppType = typeof routes;

Bun.serve({
	fetch: app.fetch,
	port: env.API_PORT,
});

console.log(`API running on http://localhost:${env.API_PORT}`);
