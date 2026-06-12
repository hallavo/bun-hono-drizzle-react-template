import { Tasks } from "./components/Tasks.js";

export function App() {
	return (
		<div style={{ maxWidth: 600, margin: "2rem auto", fontFamily: "system-ui" }}>
			<h1>Task Manager</h1>
			<Tasks />
		</div>
	);
}
