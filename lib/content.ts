/**
 * Phase 4: Server-Safe Content Loader & Caching
 *
 * Reads normalized JSON content from /content/raw/ and provides typed,
 * cached accessor functions for the Next.js App Router.
 *
 * Design decisions:
 * - Reads from raw JSON (not MDX) because the JSON files contain the
 *   complete, typed data structure including the HTML content string.
 *   The MDX files wrap this in dangerouslySetInnerHTML and are intended
 *   for future progressive enhancement to React components.
 * - Uses React's cache() to deduplicate filesystem reads within a
 *   single server request (SSR) or build pass (SSG). Multiple calls
 *   to getAllPages() in the same render tree share one read.
 * - Builds full slug paths for nested pages (e.g., "services/print-branding")
 *   by resolving parent→child relationships from the page data.
 * - Never throws — returns undefined for missing content.
 */

import { readdir, readFile } from "fs/promises";
import { join } from "path";
import { cache } from "react";

import type {
  PageContent,
  PostContent,
  SEOData,
} from "@/types/content";

// ─── Paths ────────────────────────────────────────────────────────────────────

const CONTENT_DIR = join(process.cwd(), "content", "raw");
const PAGES_DIR = join(CONTENT_DIR, "pages");
const POSTS_DIR = join(CONTENT_DIR, "posts");

// ─── Internal helpers ─────────────────────────────────────────────────────────

/**
 * Safely read and parse a JSON file. Returns null on any error
 * (missing file, bad JSON, etc.) — never throws.
 */
async function readJsonFile<T>(filePath: string): Promise<T | null> {
  try {
    const raw = await readFile(filePath, "utf-8");
    return JSON.parse(raw) as T;
  } catch {
    return null;
  }
}

/**
 * Read all JSON files from a directory and parse them.
 * Silently skips files that fail to parse.
 */
async function readAllFromDir<T>(dir: string): Promise<T[]> {
  let fileNames: string[];
  try {
    fileNames = await readdir(dir);
  } catch {
    return [];
  }

  const jsonFiles = fileNames.filter((f) => f.endsWith(".json"));
  const results: T[] = [];

  for (const file of jsonFiles) {
    const data = await readJsonFile<T>(join(dir, file));
    if (data !== null) {
      results.push(data);
    }
  }

  return results;
}

// ─── Page slug resolution ─────────────────────────────────────────────────────

/**
 * A page with its resolved full slug path.
 * For top-level pages (parent === 0), fullSlug === slug.
 * For child pages, fullSlug includes the parent path (e.g., "services/print-branding").
 */
export interface ResolvedPage extends PageContent {
  /** The full URL path segments (e.g., "services/print-branding") */
  fullSlug: string;
}

/**
 * Build a lookup from page ID → slug, then resolve each page's
 * full slug path by walking the parent chain.
 *
 * Handles:
 * - Top-level pages (parent === 0) → fullSlug = slug
 * - Single-level nesting (parent points to a top-level page)
 * - Multi-level nesting (parent chain of arbitrary depth)
 * - Circular references (breaks after 10 levels to prevent infinite loops)
 */
function resolvePageSlugs(pages: PageContent[]): ResolvedPage[] {
  // Build ID → page lookup
  const byId = new Map<number, PageContent>();
  for (const page of pages) {
    byId.set(page.id, page);
  }

  return pages.map((page) => {
    const segments: string[] = [page.slug];
    let current = page;
    let depth = 0;
    const maxDepth = 10;

    // Walk up the parent chain
    while (current.parent !== 0 && depth < maxDepth) {
      const parentPage = byId.get(current.parent);
      if (!parentPage) break; // Parent not found (orphan) — stop
      segments.unshift(parentPage.slug);
      current = parentPage;
      depth++;
    }

    return {
      ...page,
      fullSlug: segments.join("/"),
    };
  });
}

// ─── Cached data loaders ──────────────────────────────────────────────────────
//
// React's cache() ensures that within a single server render or static
// generation pass, these functions are called at most once. This is
// critical because multiple components and generateMetadata/generateStaticParams
// may all call getAllPages() — without cache(), each call would re-read
// every JSON file from disk.

/**
 * Load all published pages with resolved full slug paths.
 * Cached per server request / build pass.
 */
export const getAllPages = cache(async (): Promise<ResolvedPage[]> => {
  const pages = await readAllFromDir<PageContent>(PAGES_DIR);
  return resolvePageSlugs(pages);
});

/**
 * Load all published posts, sorted by date (newest first).
 * Cached per server request / build pass.
 */
export const getAllPosts = cache(async (): Promise<PostContent[]> => {
  const posts = await readAllFromDir<PostContent>(POSTS_DIR);
  // Sort by date descending (newest first) for blog listing
  return posts.sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );
});

// ─── Single-item lookups ──────────────────────────────────────────────────────

/**
 * Find a page by its full slug path (e.g., "services/print-branding").
 * Returns undefined if not found — never throws.
 */
export async function getPageBySlug(
  fullSlug: string
): Promise<ResolvedPage | undefined> {
  const pages = await getAllPages();
  return pages.find((p) => p.fullSlug === fullSlug);
}

/**
 * Find a post by its slug (e.g., "glow-signs-vs-digital-printing-guide").
 * Returns undefined if not found — never throws.
 */
export async function getPostBySlug(
  slug: string
): Promise<PostContent | undefined> {
  const posts = await getAllPosts();
  return posts.find((p) => p.slug === slug);
}

// ─── Convenience lookups ──────────────────────────────────────────────────────

/**
 * Get all child pages for a given parent slug.
 * Useful for rendering sub-navigation (e.g., all services under /services).
 */
export async function getChildPages(
  parentSlug: string
): Promise<ResolvedPage[]> {
  const pages = await getAllPages();
  const parent = pages.find((p) => p.slug === parentSlug && p.parent === 0);
  if (!parent) return [];
  return pages.filter((p) => p.parent === parent.id);
}

/**
 * Get posts filtered by category slug.
 */
export async function getPostsByCategory(
  category: string
): Promise<PostContent[]> {
  const posts = await getAllPosts();
  return posts.filter((p) => p.categories.includes(category));
}

/**
 * Get all unique categories from published posts.
 */
export async function getAllCategories(): Promise<string[]> {
  const posts = await getAllPosts();
  const categories = new Set<string>();
  for (const post of posts) {
    for (const cat of post.categories) {
      categories.add(cat);
    }
  }
  return Array.from(categories).sort();
}

/**
 * Get all unique tags from published posts.
 */
export async function getAllTags(): Promise<string[]> {
  const posts = await getAllPosts();
  const tags = new Set<string>();
  for (const post of posts) {
    for (const tag of post.tags) {
      tags.add(tag);
    }
  }
  return Array.from(tags).sort();
}

// ─── Static params helpers ────────────────────────────────────────────────────
//
// These are designed to be called directly from generateStaticParams()
// in the route files. They return the exact shape Next.js expects.

/**
 * Returns params for /app/[...slug]/page.tsx (catch-all page routes).
 * Each param is { slug: string[] } — the segments of the full path.
 *
 * Examples:
 *   "about-us"                    → { slug: ["about-us"] }
 *   "services"                    → { slug: ["services"] }
 *   "services/print-branding"     → { slug: ["services", "print-branding"] }
 */
export async function getPageStaticParams(): Promise<
  { slug: string[] }[]
> {
  const pages = await getAllPages();
  return pages
    .filter((p) => p.slug !== "home") // Homepage is handled by /app/page.tsx
    .map((p) => ({
      slug: p.fullSlug.split("/"),
    }));
}

/**
 * Returns params for /app/blog/[slug]/page.tsx (individual post routes).
 * Each param is { slug: string } — the post slug.
 */
export async function getPostStaticParams(): Promise<
  { slug: string }[]
> {
  const posts = await getAllPosts();
  return posts.map((p) => ({
    slug: p.slug,
  }));
}
