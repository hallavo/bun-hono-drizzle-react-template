import path from "node:path";
import { defineConfig } from "drizzle-kit";

const __dirname = path.dirname(new URL(import.meta.url).pathname);

export default defineConfig({
	dialect: "postgresql",
	schema: path.join(__dirname, "src/schema/index.ts"),
	out: path.join(__dirname, "migrations"),
	dbCredentials: {
		// biome-ignore lint/style/noNonNullAssertion: validated by @repo/shared env at runtime
		url: process.env.DATABASE_URL!,
	},
});
