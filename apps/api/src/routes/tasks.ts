import { zValidator } from "@hono/zod-validator";
import { db, insertTaskSchema, tasks } from "@repo/db";
import { eq } from "drizzle-orm";
import { Hono } from "hono";
import { z } from "zod";

const patchTaskSchema = z.object({
	completed: z.boolean(),
});

export const tasksRoutes = new Hono()
	.get("/", async (c) => {
		const allTasks = await db.select().from(tasks).orderBy(tasks.createdAt);
		return c.json(allTasks);
	})
	.post("/", zValidator("json", insertTaskSchema), async (c) => {
		const body = c.req.valid("json");
		const [created] = await db.insert(tasks).values(body).returning();
		return c.json(created, 201);
	})
	.patch("/:id", zValidator("json", patchTaskSchema), async (c) => {
		const id = Number(c.req.param("id"));
		const body = c.req.valid("json");
		const [updated] = await db
			.update(tasks)
			.set({ completed: body.completed })
			.where(eq(tasks.id, id))
			.returning();
		return c.json(updated);
	});
