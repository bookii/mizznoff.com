import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const posts = defineCollection({
	loader: glob({ base: "./src/content/posts", pattern: "*/index.md" }),
	schema: ({ image }) =>
		z.object({
			title: z.string(),
			publishedAt: z.coerce.date(),
			tags: z.array(z.string()).default([]),
			thumbnail: image().optional(),
			draft: z.boolean().default(false),
		}),
});

const projects = defineCollection({
	loader: glob({ base: "./src/content/projects", pattern: "*/index.yaml" }),
	schema: ({ image }) =>
		z.object({
			title: z.string(),
			description: z.string(),
			url: z.url(),
			thumbnail: image().optional(),
			descendingOrder: z.number(),
		}),
});

const works = defineCollection({
	loader: glob({ base: "./src/content/works", pattern: "*/index.yaml" }),
	schema: ({ image }) =>
		z.object({
			title: z.string(),
			thumbnail: image(),
			descendingOrder: z.number(),
		}),
});

export const collections = { posts, projects, works };
