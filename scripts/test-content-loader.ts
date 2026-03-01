/**
 * Test script for Phase 4: Content Loader verification.
 *
 * Validates that all content loads correctly, slug resolution works,
 * parent-child relationships are properly mapped, and no data is lost.
 *
 * Usage: npx tsx scripts/test-content-loader.ts
 */

import { readdir } from "fs/promises";
import { join, resolve } from "path";

// ── We can't use React cache() outside a React render context, so we
//    re-implement the core logic here for testing purposes ──

import { readFile } from "fs/promises";

interface PageContent {
  id: number;
  slug: string;
  title: string;
  content: string;
  type: "page";
  parent: number;
  menuOrder: number;
  seo: Record<string, unknown>;
  images: string[];
  manualReviewNeeded: boolean;
  reviewNotes: string[];
}

interface PostContent {
  id: number;
  slug: string;
  title: string;
  content: string;
  type: "post";
  date: string;
  modified: string;
  author: string;
  excerpt: string;
  categories: string[];
  tags: string[];
  seo: Record<string, unknown>;
  images: string[];
  manualReviewNeeded: boolean;
  reviewNotes: string[];
}

interface ResolvedPage extends PageContent {
  fullSlug: string;
}

const PROJECT_ROOT = resolve(__dirname, "..");
const PAGES_DIR = join(PROJECT_ROOT, "content", "raw", "pages");
const POSTS_DIR = join(PROJECT_ROOT, "content", "raw", "posts");

async function readJsonFile<T>(filePath: string): Promise<T | null> {
  try {
    const raw = await readFile(filePath, "utf-8");
    return JSON.parse(raw) as T;
  } catch {
    return null;
  }
}

async function readAllFromDir<T>(dir: string): Promise<T[]> {
  const fileNames = await readdir(dir);
  const jsonFiles = fileNames.filter((f) => f.endsWith(".json"));
  const results: T[] = [];
  for (const file of jsonFiles) {
    const data = await readJsonFile<T>(join(dir, file));
    if (data !== null) results.push(data);
  }
  return results;
}

function resolvePageSlugs(pages: PageContent[]): ResolvedPage[] {
  const byId = new Map<number, PageContent>();
  for (const page of pages) {
    byId.set(page.id, page);
  }

  return pages.map((page) => {
    const segments: string[] = [page.slug];
    let current = page;
    let depth = 0;
    while (current.parent !== 0 && depth < 10) {
      const parentPage = byId.get(current.parent);
      if (!parentPage) break;
      segments.unshift(parentPage.slug);
      current = parentPage;
      depth++;
    }
    return { ...page, fullSlug: segments.join("/") };
  });
}

// ── Tests ─────────────────────────────────────────────────────────────────────

let passed = 0;
let failed = 0;

function assert(condition: boolean, message: string) {
  if (condition) {
    passed++;
  } else {
    failed++;
    console.error(`  FAIL: ${message}`);
  }
}

async function main() {
  console.log("=== Phase 4: Content Loader Tests ===\n");

  // ── Load all data ──
  const rawPages = await readAllFromDir<PageContent>(PAGES_DIR);
  const rawPosts = await readAllFromDir<PostContent>(POSTS_DIR);
  const pages = resolvePageSlugs(rawPages);
  const posts = rawPosts.sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );

  // ── Test 1: File counts match expectations ──
  console.log("1. File count validation");
  const pageFiles = (await readdir(PAGES_DIR)).filter((f) => f.endsWith(".json"));
  const postFiles = (await readdir(POSTS_DIR)).filter((f) => f.endsWith(".json"));
  assert(pages.length === pageFiles.length, `All page JSON files loaded (expected ${pageFiles.length}, got ${pages.length})`);
  assert(posts.length === postFiles.length, `All post JSON files loaded (expected ${postFiles.length}, got ${posts.length})`);
  assert(pages.length === 33, `Expected 33 pages, got ${pages.length}`);
  assert(posts.length === 18, `Expected 18 posts, got ${posts.length}`);
  console.log(`  Pages: ${pages.length}, Posts: ${posts.length}`);

  // ── Test 2: All pages have required fields ──
  console.log("\n2. Page data integrity");
  for (const page of pages) {
    assert(typeof page.slug === "string" && page.slug.length > 0, `Page "${page.slug}" has slug`);
    assert(typeof page.title === "string" && page.title.length > 0, `Page "${page.slug}" has title`);
    assert(typeof page.content === "string", `Page "${page.slug}" has content`);
    assert(typeof page.fullSlug === "string" && page.fullSlug.length > 0, `Page "${page.slug}" has fullSlug`);
    assert(typeof page.id === "number", `Page "${page.slug}" has numeric ID`);
    assert(page.type === "page", `Page "${page.slug}" has type "page"`);
    assert(typeof page.seo === "object" && page.seo !== null, `Page "${page.slug}" has seo object`);
    assert(Array.isArray(page.images), `Page "${page.slug}" has images array`);
  }
  console.log(`  All ${pages.length} pages have required fields`);

  // ── Test 3: All posts have required fields ──
  console.log("\n3. Post data integrity");
  for (const post of posts) {
    assert(typeof post.slug === "string" && post.slug.length > 0, `Post "${post.slug}" has slug`);
    assert(typeof post.title === "string" && post.title.length > 0, `Post "${post.slug}" has title`);
    assert(typeof post.content === "string" && post.content.length > 0, `Post "${post.slug}" has content`);
    assert(post.type === "post", `Post "${post.slug}" has type "post"`);
    assert(Array.isArray(post.categories), `Post "${post.slug}" has categories array`);
    assert(Array.isArray(post.tags), `Post "${post.slug}" has tags array`);
  }
  console.log(`  All ${posts.length} posts have required fields`);

  // ── Test 4: Parent-child slug resolution ──
  console.log("\n4. Parent-child slug resolution");

  const topLevel = pages.filter((p) => p.parent === 0);
  const childPages = pages.filter((p) => p.parent !== 0);
  assert(topLevel.length === 9, `Expected 9 top-level pages, got ${topLevel.length}`);
  assert(childPages.length === 24, `Expected 24 child pages, got ${childPages.length}`);

  // Top-level pages should have simple slugs
  for (const page of topLevel) {
    assert(page.fullSlug === page.slug, `Top-level page "${page.slug}" has fullSlug === slug (got "${page.fullSlug}")`);
  }

  // Child pages should have parent/child slug format
  const servicesChildren = pages.filter((p) => p.parent === 15);
  const projectsChildren = pages.filter((p) => p.parent === 19);

  assert(servicesChildren.length === 18, `Expected 18 services children, got ${servicesChildren.length}`);
  assert(projectsChildren.length === 6, `Expected 6 projects children, got ${projectsChildren.length}`);

  for (const child of servicesChildren) {
    assert(child.fullSlug.startsWith("services/"), `Services child "${child.slug}" has fullSlug starting with "services/" (got "${child.fullSlug}")`);
    assert(child.fullSlug === `services/${child.slug}`, `Services child "${child.slug}" fullSlug is "services/${child.slug}" (got "${child.fullSlug}")`);
  }

  for (const child of projectsChildren) {
    assert(child.fullSlug.startsWith("projects/"), `Projects child "${child.slug}" has fullSlug starting with "projects/" (got "${child.fullSlug}")`);
    assert(child.fullSlug === `projects/${child.slug}`, `Projects child "${child.slug}" fullSlug is "projects/${child.slug}" (got "${child.fullSlug}")`);
  }

  console.log("  Parent-child mapping:");
  console.log(`    services → ${servicesChildren.length} children`);
  console.log(`    projects → ${projectsChildren.length} children`);

  // ── Test 5: Slug uniqueness ──
  console.log("\n5. Slug uniqueness");
  const pageFullSlugs = pages.map((p) => p.fullSlug);
  const uniquePageSlugs = new Set(pageFullSlugs);
  assert(uniquePageSlugs.size === pageFullSlugs.length, `All page fullSlugs are unique (${uniquePageSlugs.size} unique out of ${pageFullSlugs.length})`);

  const postSlugs = posts.map((p) => p.slug);
  const uniquePostSlugs = new Set(postSlugs);
  assert(uniquePostSlugs.size === postSlugs.length, `All post slugs are unique (${uniquePostSlugs.size} unique out of ${postSlugs.length})`);

  // No overlap between page fullSlugs and post slugs (posts will be under /blog/)
  const overlap = pageFullSlugs.filter((s) => postSlugs.includes(s));
  assert(overlap.length === 0, `No slug overlap between pages and posts (found: ${overlap.join(", ")})`);

  // ── Test 6: Specific page lookups ──
  console.log("\n6. Specific page lookups");

  const home = pages.find((p) => p.fullSlug === "home");
  assert(home !== undefined, 'Found page with fullSlug "home"');
  assert(home?.title === "Home", `Home page title is "Home" (got "${home?.title}")`);

  const aboutUs = pages.find((p) => p.fullSlug === "about-us");
  assert(aboutUs !== undefined, 'Found page with fullSlug "about-us"');

  const printBranding = pages.find((p) => p.fullSlug === "services/print-branding");
  assert(printBranding !== undefined, 'Found page with fullSlug "services/print-branding"');
  assert(printBranding?.title === "Print Branding", `Print branding title correct (got "${printBranding?.title}")`);

  const aocc = pages.find((p) => p.fullSlug === "projects/aocc-trivandrum-civil-mep-renovation");
  assert(aocc !== undefined, 'Found page with fullSlug "projects/aocc-trivandrum-civil-mep-renovation"');

  // ── Test 7: Post sorting ──
  console.log("\n7. Post sorting (newest first)");
  for (let i = 1; i < posts.length; i++) {
    const prevDate = new Date(posts[i - 1].date).getTime();
    const currDate = new Date(posts[i].date).getTime();
    assert(prevDate >= currDate, `Post "${posts[i - 1].slug}" (${posts[i - 1].date}) >= "${posts[i].slug}" (${posts[i].date})`);
  }
  console.log(`  First post: "${posts[0].slug}" (${posts[0].date})`);
  console.log(`  Last post: "${posts[posts.length - 1].slug}" (${posts[posts.length - 1].date})`);

  // ── Test 8: Static params generation ──
  console.log("\n8. Static params generation");

  // Page params (excluding home)
  const pageParams = pages
    .filter((p) => p.slug !== "home")
    .map((p) => ({ slug: p.fullSlug.split("/") }));

  assert(pageParams.length === 32, `Expected 32 page params (33 - home), got ${pageParams.length}`);

  // Verify nested params have multiple segments
  const nestedParams = pageParams.filter((p) => p.slug.length > 1);
  assert(nestedParams.length === 24, `Expected 24 nested page params, got ${nestedParams.length}`);

  // Verify "services/print-branding" produces ["services", "print-branding"]
  const pbParam = pageParams.find(
    (p) => p.slug[0] === "services" && p.slug[1] === "print-branding"
  );
  assert(pbParam !== undefined, 'Found static param for services/print-branding');
  assert(pbParam?.slug.length === 2, `services/print-branding has 2 segments (got ${pbParam?.slug.length})`);

  // Post params
  const postParams = posts.map((p) => ({ slug: p.slug }));
  assert(postParams.length === 18, `Expected 18 post params, got ${postParams.length}`);

  // ── Test 9: Content not empty for all items ──
  console.log("\n9. Content validation");
  const emptyPages = pages.filter((p) => p.content.length === 0);
  const emptyPosts = posts.filter((p) => p.content.length === 0);
  assert(emptyPages.length === 0, `No pages with empty content (found ${emptyPages.length}: ${emptyPages.map((p) => p.slug).join(", ")})`);
  assert(emptyPosts.length === 0, `No posts with empty content (found ${emptyPosts.length}: ${emptyPosts.map((p) => p.slug).join(", ")})`);

  // ── Test 10: No absolute URLs in content ──
  console.log("\n10. Data quality checks");
  let absoluteUrlCount = 0;
  for (const page of pages) {
    const matches = page.content.match(/https?:\/\/impulsebranding\.in\//g);
    if (matches) absoluteUrlCount += matches.length;
  }
  for (const post of posts) {
    const matches = post.content.match(/https?:\/\/impulsebranding\.in\//g);
    if (matches) absoluteUrlCount += matches.length;
  }
  assert(absoluteUrlCount === 0, `No absolute impulsebranding.in URLs in content (found ${absoluteUrlCount})`);

  // ── Test 11: getChildPages simulation ──
  console.log("\n11. getChildPages simulation");
  const servicesParent = pages.find((p) => p.slug === "services" && p.parent === 0);
  const servicesChildPages = servicesParent ? pages.filter((p) => p.parent === servicesParent.id) : [];
  assert(servicesChildPages.length === 18, `getChildPages("services") returns ${servicesChildPages.length} children`);

  const projectsParent = pages.find((p) => p.slug === "projects" && p.parent === 0);
  const projectsChildPages = projectsParent ? pages.filter((p) => p.parent === projectsParent.id) : [];
  assert(projectsChildPages.length === 6, `getChildPages("projects") returns ${projectsChildPages.length} children`);

  // ── Summary ──
  console.log("\n" + "=".repeat(50));
  console.log(`  PASSED: ${passed}`);
  console.log(`  FAILED: ${failed}`);
  console.log("=".repeat(50));

  if (failed > 0) {
    console.log("\n  Some tests failed! Review the FAIL messages above.");
    process.exit(1);
  } else {
    console.log("\n  All tests passed! Content loader is working correctly.");
  }
}

main().catch((e) => {
  console.error("FATAL:", e);
  process.exit(1);
});
