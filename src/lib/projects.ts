import { getCollection } from "astro:content";

export async function getProjectsInOrder() {
	const projects = await getCollection("projects");
	return projects.sort(
		(a, b) => b.data.descendingOrder - a.data.descendingOrder,
	);
}
