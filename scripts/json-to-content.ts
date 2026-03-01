/**
 * Phase 3: JSON → MDX Conversion Script
 *
 * Reads flat JSON files from /content/raw/pages/ and /content/raw/posts/,
 * converts each to an .mdx file with YAML frontmatter + raw HTML body.
 *
 * CRITICAL: The HTML body is NOT converted to MDX components. It is stored
 * as raw HTML within the MDX file to prevent compilation errors from
 * messy WordPress markup. The content will be rendered via
 * dangerouslySetInnerHTML initially, then progressively converted to
 * React components in later phases.
 *
 * Usage: npx tsx scripts/json-to-content.ts
 */

import { readdir, readFile, writeFile, mkdir } from "fs/promises";
import { join, resolve } from "path";

// gray-matter is CJS
import { createRequire } from "module";
const require = createRequire(import.meta.url);
const matter = require("gray-matter");

// ─── Configuration ───────────────────────────────────────────────────────────

const PROJECT_ROOT = resolve(__dirname, "..");
const RAW_PAGES = join(PROJECT_ROOT, "content", "raw", "pages");
const RAW_POSTS = join(PROJECT_ROOT, "content", "raw", "posts");
const OUTPUT_PAGES = join(PROJECT_ROOT, "content", "pages");
const OUTPUT_POSTS = join(PROJECT_ROOT, "content", "posts");

// ─── Types ───────────────────────────────────────────────────────────────────

interface RawContent {
  id: number;
  slug: string;
  title: string;
  content: string;
  type: "page" | "post";
  status: string;
  date: string;
  modified: string;
  author: string;
  excerpt: string;
  parent: number;
  menuOrder: number;
  seo: {
    title: string;
    description: string;
    canonical: string;
    ogImage: string;
    focusKeyword: string;
    faqSchema: Record<string, unknown> | null;
    articleSchema: Record<string, unknown> | null;
  };
  categories: string[];
  tags: string[];
  images: string[];
  breakdanceSource: boolean;
  manualReviewNeeded: boolean;
  reviewNotes: string[];
}

// ─── Conversion ──────────────────────────────────────────────────────────────

function jsonToMdx(raw: RawContent): string {
  // Build frontmatter data (everything except content)
  const frontmatter: Record<string, unknown> = {
    slug: raw.slug,
    title: raw.title,
    type: raw.type,
    date: raw.date,
    modified: raw.modified,
    excerpt: raw.excerpt,
    seo: raw.seo,
    images: raw.images,
  };

  // Page-specific fields
  if (raw.type === "page") {
    frontmatter.parent = raw.parent;
    frontmatter.menuOrder = raw.menuOrder;
  }

  // Post-specific fields
  if (raw.type === "post") {
    frontmatter.author = raw.author;
    frontmatter.categories = raw.categories;
    frontmatter.tags = raw.tags;
  }

  // Review metadata
  if (raw.manualReviewNeeded) {
    frontmatter.manualReviewNeeded = true;
    frontmatter.reviewNotes = raw.reviewNotes;
  }

  // Use gray-matter's stringify to produce YAML frontmatter + body
  // The body is raw HTML wrapped in a <div> to prevent MDX parsing issues
  const body = `<div dangerouslySetInnerHTML={{__html: content}} />\n\nexport const content = ${JSON.stringify(raw.content)};\n`;

  return matter.stringify(body, frontmatter);
}

// ─── Main ────────────────────────────────────────────────────────────────────

async function processDirectory(inputDir: string, outputDir: string, label: string): Promise<number> {
  await mkdir(outputDir, { recursive: true });

  const files = (await readdir(inputDir)).filter((f) => f.endsWith(".json"));
  let count = 0;

  for (const file of files) {
    const filePath = join(inputDir, file);
    const rawJson = await readFile(filePath, "utf-8");
    const raw: RawContent = JSON.parse(rawJson);

    const mdxContent = jsonToMdx(raw);
    const outputFile = join(outputDir, file.replace(".json", ".mdx"));
    await writeFile(outputFile, mdxContent, "utf-8");

    count++;
  }

  console.log(`  ${label}: ${count} files -> ${outputDir}`);
  return count;
}

async function main() {
  console.log("=== Phase 3: JSON → MDX Conversion ===\n");

  const pages = await processDirectory(RAW_PAGES, OUTPUT_PAGES, "Pages");
  const posts = await processDirectory(RAW_POSTS, OUTPUT_POSTS, "Posts");

  console.log(`\n=== Conversion Complete ===`);
  console.log(`  Total: ${pages + posts} MDX files`);
}

main().catch((e) => {
  console.error("FATAL:", e);
  process.exit(1);
});
