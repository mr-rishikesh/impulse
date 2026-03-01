/**
 * Content type definitions for the Impulse Website migration.
 *
 * These types match the normalized JSON output from Phase 2
 * (scripts/normalize-content.ts) and are consumed by the content
 * loader (lib/content.ts) and Next.js route handlers.
 */

// ─── SEO ──────────────────────────────────────────────────────────────────────

export interface SEOData {
  title: string;
  description: string;
  canonical: string;
  ogImage: string;
  focusKeyword: string;
  faqSchema: Record<string, unknown> | null;
  articleSchema: Record<string, unknown> | null;
}

// ─── Pages ────────────────────────────────────────────────────────────────────

export interface PageContent {
  id: number;
  slug: string;
  title: string;
  content: string;
  type: "page";
  status: string;
  date: string;
  modified: string;
  author: string;
  excerpt: string;
  parent: number;
  menuOrder: number;
  seo: SEOData;
  categories: string[];
  tags: string[];
  images: string[];
  breakdanceSource: boolean;
  manualReviewNeeded: boolean;
  reviewNotes: string[];
}

// ─── Posts ────────────────────────────────────────────────────────────────────

export interface PostContent {
  id: number;
  slug: string;
  title: string;
  content: string;
  type: "post";
  status: string;
  date: string;
  modified: string;
  author: string;
  excerpt: string;
  parent: number;
  menuOrder: number;
  seo: SEOData;
  categories: string[];
  tags: string[];
  images: string[];
  breakdanceSource: boolean;
  manualReviewNeeded: boolean;
  reviewNotes: string[];
}

// ─── Union type for either content type ───────────────────────────────────────

export type ContentItem = PageContent | PostContent;

// ─── MDX Frontmatter (subset used after JSON → MDX conversion) ────────────────

export interface PageFrontmatter {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  modified: string;
  parent: number;
  menuOrder: number;
  seo: SEOData;
  images: string[];
  manualReviewNeeded: boolean;
  reviewNotes: string[];
}

export interface PostFrontmatter {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  modified: string;
  author: string;
  categories: string[];
  tags: string[];
  seo: SEOData;
  images: string[];
  manualReviewNeeded: boolean;
  reviewNotes: string[];
}
