import { getCollection } from "astro:content";

export async function getWorksInOrder() {
	const works = await getCollection("works");
	return works.sort((a, b) => b.data.descendingOrder - a.data.descendingOrder);
}
