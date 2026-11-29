// @ts-check
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "astro/config";
import remarkBreaks from "remark-breaks";
import remarkCjkFriendly from "remark-cjk-friendly";

export default defineConfig({
	site: "https://mizznoff.com",
	integrations: [sitemap()],
	markdown: {
		remarkPlugins: [remarkBreaks, remarkCjkFriendly],
	},
	vite: {
		plugins: [tailwindcss()],
	},
});
