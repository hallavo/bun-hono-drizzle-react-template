import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { client } from "../client.js";

export function Tasks() {
	const queryClient = useQueryClient();

	const { data: tasks, isLoading } = useQuery({
		queryKey: ["tasks"],
		queryFn: async () => {
			const res = await client.api.tasks.$get();
			if (!res.ok) throw new Error("Failed to fetch tasks");
			return res.json();
		},
	});

	const addTask = useMutation({
		mutationFn: async (title: string) => {
			const res = await client.api.tasks.$post({ json: { title } });
			if (!res.ok) throw new Error("Failed to add task");
			return res.json();
		},
		onSuccess: () => queryClient.invalidateQueries({ queryKey: ["tasks"] }),
	});

	const toggleTask = useMutation({
		mutationFn: async ({ id, completed }: { id: number; completed: boolean }) => {
			const res = await client.api.tasks[":id"].$patch({
				param: { id: String(id) },
				json: { completed },
			});
			if (!res.ok) throw new Error("Failed to update task");
			return res.json();
		},
		onSuccess: () => queryClient.invalidateQueries({ queryKey: ["tasks"] }),
	});

	if (isLoading) return <p>Loading tasks...</p>;

	return (
		<div>
			<form
				onSubmit={(e) => {
					e.preventDefault();
					const form = e.currentTarget;
					const input = form.elements.namedItem("title") as HTMLInputElement;
					if (input.value.trim()) {
						addTask.mutate(input.value.trim());
						form.reset();
					}
				}}
			>
				<input
					name="title"
					placeholder="New task..."
					required
					style={{ padding: "0.5rem", marginRight: "0.5rem" }}
				/>
				<button type="submit" style={{ padding: "0.5rem 1rem" }}>
					Add
				</button>
			</form>
			<ul style={{ listStyle: "none", padding: 0, marginTop: "1rem" }}>
				{tasks?.map((task) => (
					<li key={task.id} style={{ padding: "0.5rem 0" }}>
						<label style={{ cursor: "pointer" }}>
							<input
								type="checkbox"
								checked={task.completed}
								onChange={() => toggleTask.mutate({ id: task.id, completed: !task.completed })}
								style={{ marginRight: "0.5rem" }}
							/>
							<span
								style={{
									textDecoration: task.completed ? "line-through" : "none",
									opacity: task.completed ? 0.6 : 1,
								}}
							>
								{task.title}
							</span>
						</label>
					</li>
				))}
			</ul>
		</div>
	);
}
