import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const work = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/work' }),
  schema: z.object({
    lang: z.enum(['en', 'ru']),
    page: z.string(),
    metaTitle: z.string().optional(),
    metaDescription: z.string().optional(),
    title: z.string(),
    summary: z.string(),
    company: z.string(),
    role: z.string(),
    period: z.string(),
    capabilities: z.array(z.string()),
    metrics: z.array(z.object({ value: z.string(), label: z.string() })).default([]),
    featured: z.boolean().default(false),
    draft: z.boolean().default(false),
    order: z.number().default(100),
  }),
});

const knowledge = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/knowledge' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    category: z.enum(['Product Leadership','Product Operations','Platforms','Monetization','Publishing','AI Workflows']),
    publishedAt: z.coerce.date(),
    updatedAt: z.coerce.date().optional(),
    draft: z.boolean().default(true),
    featured: z.boolean().default(false),
  }),
});

const articles = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/articles' }),
  schema: z.object({
    lang: z.enum(['en', 'ru']),
    page: z.string(),
    metaTitle: z.string().optional(),
    metaDescription: z.string().optional(),
    title: z.string(),
    description: z.string(),
    project: z.string().optional(),
    publishedAt: z.coerce.date(),
    readingMinutes: z.number().optional(),
    keywords: z.array(z.string()).default([]),
    software: z
      .object({
        name: z.string(),
        repo: z.string(),
        language: z.string(),
        license: z.string(),
        version: z.string().optional(),
      })
      .optional(),
    faq: z.array(z.object({ q: z.string(), a: z.string() })).default([]),
    draft: z.boolean().default(false),
  }),
});

export const collections = { work, knowledge, articles };
