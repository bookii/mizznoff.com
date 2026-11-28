// @ts-check
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "astro/config";
import remarkBreaks from "remark-breaks";
import remarkCjkFriendly from "remark-cjk-friendly";

export default defineConfig({
	site: "https://mizznoff.com",
	markdown: {
		remarkPlugins: [remarkBreaks, remarkCjkFriendly],
	},
	vite: {
		plugins: [tailwindcss()],
	},
});
