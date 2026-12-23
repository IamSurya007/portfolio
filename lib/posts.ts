import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import matter from "gray-matter";

const POSTS_DIR = join(process.cwd(), "content/blogs");
const WORDS_PER_MINUTE = 220;

export interface PostMeta {
  slug: string;
  title: string;
  description: string;
  /** Publish date as YYYY-MM-DD. */
  date: string;
  tags: string[];
  /** Drafts show up in `npm run dev` only, never in a production build. */
  draft: boolean;
  readingMinutes: number;
}

export interface Post extends PostMeta {
  /** MDX source without the frontmatter. */
  body: string;
}

function readPost(file: string): Post {
  const { data, content } = matter(readFileSync(join(POSTS_DIR, file), "utf8"));
  const fail = (message: string): never => {
    throw new Error(`content/blogs/${file}: ${message}`);
  };

  if (typeof data.title !== "string" || !data.title) fail("missing `title` in frontmatter");
  if (typeof data.description !== "string" || !data.description) fail("missing `description` in frontmatter");
  // YAML turns an unquoted 2026-01-31 into a Date; a quoted one stays a string.
  const parsed = new Date(data.date ?? NaN);
  if (Number.isNaN(parsed.getTime())) fail("`date` must look like 2026-01-31");

  return {
    slug: file.replace(/\.mdx$/, ""),
    title: data.title,
    description: data.description,
    date: parsed.toISOString().slice(0, 10),
    tags: Array.isArray(data.tags) ? data.tags.map(String) : [],
    draft: data.draft === true,
    readingMinutes: Math.max(1, Math.round(content.split(/\s+/).length / WORDS_PER_MINUTE)),
    body: content,
  };
}

/** Every visible post, newest first. */
export function getPosts(): Post[] {
  return readdirSync(POSTS_DIR)
    .filter((file) => file.endsWith(".mdx"))
    .map(readPost)
    .filter((post) => !post.draft || process.env.NODE_ENV !== "production")
    .sort((a, b) => b.date.localeCompare(a.date));
}

/** Post details without the body, safe to hand to client components. */
export function getPostList(): PostMeta[] {
  return getPosts().map(({ slug, title, description, date, tags, draft, readingMinutes }) => ({
    slug, title, description, date, tags, draft, readingMinutes,
  }));
}

export function getPost(slug: string): Post | undefined {
  return getPosts().find((post) => post.slug === slug);
}
