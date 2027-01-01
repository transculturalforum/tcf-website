import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

// One Markdown file per article. Footnotes are plain Markdown: [^1] in the text, [^1]: below.
const articles = defineCollection({
  loader: glob({ pattern: "*.md", base: "./src/content/articles" }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    author: z.string(),
    role: z.string(),
    date: z.date(),
    sample: z.boolean().default(false),
  }),
});

export const collections = { articles };
