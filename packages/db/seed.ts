import { db, tasks } from "./src/index.js";

await db
	.insert(tasks)
	.values([
		{ title: "Set up the monorepo" },
		{ title: "Add authentication" },
		{ title: "Deploy to production" },
	]);

console.log("Seeded 3 tasks");
process.exit(0);
