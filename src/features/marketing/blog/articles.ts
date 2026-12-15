// Every article in ./posts, read at build time by Vite. See posts/_template.md
// for how to add one, and blog.js for the parser shared with
// scripts/static-pages.mjs.
import { isArticleFile, parseArticle, sortArticles } from './blog.js';

export type Article = {
  slug: string;
  title: string;
  description: string;
  date: string;
  author: string;
  image: string;
  body: string;
};

const files = import.meta.glob('./posts/*.md', { query: '?raw', import: 'default', eager: true }) as Record<string, string>;

export const ARTICLES: Article[] = sortArticles(
  Object.entries(files)
    .filter(([file]) => isArticleFile(file))
    .map(([file, raw]) => parseArticle(raw, file)),
);
