import { z } from "zod";

const envSchema = z.object({
	DATABASE_URL: z.string(),
	API_PORT: z.coerce.number().default(3000),
	WEB_PORT: z.coerce.number().default(5173),
	NODE_ENV: z.enum(["development", "production", "test"]).default("development"),
});

export const env = envSchema.parse(process.env);
export type Env = z.infer<typeof envSchema>;
