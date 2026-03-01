/**
 * Phase 7: Redirect Map Generator
 *
 * Generates Next.js-compatible redirects to preserve SEO equity
 * during WordPress → Next.js migration.
 *
 * Redirect sources:
 * 1. Post slug redirects: /{post-slug} → /blog/{post-slug} (WP used /%postname%/)
 * 2. Query param redirects: /?p={id} → /{actual-slug}
 * 3. WP blogs page: /blogs → /blog (WP page was "blogs", Next.js uses "blog")
 * 4. Category/tag patterns: /category/{name} → /blog
 * 5. Author patterns: /author/{name} → /blog
 * 6. Feed patterns: /feed, /rss → homepage
 * 7. Trailing slash normalization for common WP patterns
 *
 * Outputs:
 * - /redirects.json — array for next.config.ts
 * - /migration-redirects.md — human-readable report
 *
 * Usage: npx tsx scripts/generate-redirects.ts
 */

import { readdir, readFile, writeFile } from "fs/promises";
import { join, resolve } from "path";

const PROJECT_ROOT = resolve(__dirname, "..");
const PAGES_DIR = join(PROJECT_ROOT, "content", "raw", "pages");
const POSTS_DIR = join(PROJECT_ROOT, "content", "raw", "posts");

interface ContentItem {
  id: number;
  slug: string;
  type: "page" | "post";
  parent: number;
}

interface Redirect {
  source: string;
  destination: string;
  permanent: boolean;
}

// ─── Load content data ────────────────────────────────────────────────────────

async function loadContentItems(dir: string): Promise<ContentItem[]> {
  const files = (await readdir(dir)).filter((f) => f.endsWith(".json"));
  const items: ContentItem[] = [];

  for (const file of files) {
    const raw = await readFile(join(dir, file), "utf-8");
    const json = JSON.parse(raw);
    items.push({
      id: json.id,
      slug: json.slug,
      type: json.type,
      parent: json.parent || 0,
    });
  }

  return items;
}

/**
 * Resolve full slug path for a page, accounting for parent hierarchy.
 */
function resolveFullSlug(
  page: ContentItem,
  pagesById: Map<number, ContentItem>
): string {
  const segments: string[] = [page.slug];
  let current = page;
  let depth = 0;

  while (current.parent !== 0 && depth < 10) {
    const parent = pagesById.get(current.parent);
    if (!parent) break;
    segments.unshift(parent.slug);
    current = parent;
    depth++;
  }

  return segments.join("/");
}

// ─── Redirect generators ──────────────────────────────────────────────────────

function generatePostSlugRedirects(posts: ContentItem[]): Redirect[] {
  // WordPress used /%postname%/ — posts were at root like /glow-signs-vs-digital-printing-guide/
  // Now they're at /blog/{slug}
  return posts.map((post) => ({
    source: `/${post.slug}`,
    destination: `/blog/${post.slug}`,
    permanent: true,
  }));
}

function generateQueryParamRedirects(
  pages: ContentItem[],
  posts: ContentItem[],
  pagesById: Map<number, ContentItem>
): Redirect[] {
  const redirects: Redirect[] = [];

  for (const page of pages) {
    const fullSlug = resolveFullSlug(page, pagesById);
    // Homepage special case
    const destination = page.slug === "home" ? "/" : `/${fullSlug}`;
    redirects.push({
      source: `/?p=${page.id}`,
      destination,
      permanent: true,
    });
  }

  for (const post of posts) {
    redirects.push({
      source: `/?p=${post.id}`,
      destination: `/blog/${post.slug}`,
      permanent: true,
    });
  }

  return redirects;
}

function generatePatternRedirects(): Redirect[] {
  return [
    // WP "blogs" page → Next.js "blog"
    {
      source: "/blogs",
      destination: "/blog",
      permanent: true,
    },
    // Category archives → blog
    {
      source: "/category/:slug*",
      destination: "/blog",
      permanent: true,
    },
    // Tag archives → blog
    {
      source: "/tag/:slug*",
      destination: "/blog",
      permanent: true,
    },
    // Author archives → blog
    {
      source: "/author/:slug*",
      destination: "/blog",
      permanent: true,
    },
    // Feed/RSS → homepage
    {
      source: "/feed",
      destination: "/",
      permanent: true,
    },
    {
      source: "/feed/:slug*",
      destination: "/",
      permanent: true,
    },
    {
      source: "/rss",
      destination: "/",
      permanent: true,
    },
    // WordPress comment feed
    {
      source: "/comments/feed",
      destination: "/",
      permanent: true,
    },
    // WordPress search
    {
      source: "/search/:slug*",
      destination: "/",
      permanent: false,
    },
    // WordPress login/admin (redirect to homepage, not permanent)
    {
      source: "/wp-login.php",
      destination: "/",
      permanent: false,
    },
    {
      source: "/wp-admin",
      destination: "/",
      permanent: false,
    },
    {
      source: "/wp-admin/:slug*",
      destination: "/",
      permanent: false,
    },
    // WordPress JSON API (return 404 naturally, but redirect base)
    {
      source: "/wp-json/:slug*",
      destination: "/",
      permanent: false,
    },
    // WordPress xmlrpc
    {
      source: "/xmlrpc.php",
      destination: "/",
      permanent: false,
    },
  ];
}

// ─── Markdown report ──────────────────────────────────────────────────────────

function generateReport(
  postRedirects: Redirect[],
  queryRedirects: Redirect[],
  patternRedirects: Redirect[]
): string {
  const allRedirects = [
    ...postRedirects,
    ...queryRedirects,
    ...patternRedirects,
  ];
  const permanent = allRedirects.filter((r) => r.permanent);
  const temporary = allRedirects.filter((r) => !r.permanent);

  let md = `# Migration Redirects Report\n\n`;
  md += `> Generated: ${new Date().toISOString()}\n\n`;
  md += `## Summary\n\n`;
  md += `| Type | Count |\n|---|---|\n`;
  md += `| Post slug redirects (/{slug} → /blog/{slug}) | ${postRedirects.length} |\n`;
  md += `| Query param redirects (/?p={id} → /{slug}) | ${queryRedirects.length} |\n`;
  md += `| Pattern redirects (categories, tags, feeds, etc.) | ${patternRedirects.length} |\n`;
  md += `| **Total redirects** | **${allRedirects.length}** |\n`;
  md += `| Permanent (301) | ${permanent.length} |\n`;
  md += `| Temporary (302) | ${temporary.length} |\n\n`;

  md += `---\n\n## Post Slug Redirects\n\n`;
  md += `WordPress used \`/%postname%/\` permalinks — posts were at the root URL. They now live under \`/blog/\`.\n\n`;
  md += `| Old URL | New URL |\n|---|---|\n`;
  for (const r of postRedirects) {
    md += `| \`${r.source}\` | \`${r.destination}\` |\n`;
  }

  md += `\n---\n\n## Query Parameter Redirects\n\n`;
  md += `WordPress \`/?p=ID\` URLs that may be indexed or bookmarked.\n\n`;
  md += `| Old URL | New URL | Type |\n|---|---|---|\n`;
  for (const r of queryRedirects) {
    md += `| \`${r.source}\` | \`${r.destination}\` | Page |\n`;
  }

  md += `\n---\n\n## Pattern Redirects\n\n`;
  md += `WordPress structural URLs that no longer exist.\n\n`;
  md += `| Pattern | Destination | Permanent |\n|---|---|---|\n`;
  for (const r of patternRedirects) {
    md += `| \`${r.source}\` | \`${r.destination}\` | ${r.permanent ? "Yes (301)" : "No (302)"} |\n`;
  }

  return md;
}

// ─── Main ─────────────────────────────────────────────────────────────────────

async function main() {
  console.log("=== Phase 7: Redirect Map Generator ===\n");

  const pages = await loadContentItems(PAGES_DIR);
  const posts = await loadContentItems(POSTS_DIR);

  // Build page ID → page lookup for parent resolution
  const pagesById = new Map<number, ContentItem>();
  for (const page of pages) {
    pagesById.set(page.id, page);
  }

  console.log(`  Pages: ${pages.length}`);
  console.log(`  Posts: ${posts.length}\n`);

  // Generate all redirect categories
  const postRedirects = generatePostSlugRedirects(posts);
  const queryRedirects = generateQueryParamRedirects(
    pages,
    posts,
    pagesById
  );
  const patternRedirects = generatePatternRedirects();

  // Path-based redirects go in next.config.ts redirects()
  const pathRedirects = [...patternRedirects, ...postRedirects];
  // Query param redirects (/?p=ID) can't use next.config.ts redirects()
  // because Next.js route patterns don't support query strings.
  // These are handled by middleware.ts instead.

  console.log(`  Post slug redirects:    ${postRedirects.length}`);
  console.log(`  Query param redirects:  ${queryRedirects.length} (via middleware)`);
  console.log(`  Pattern redirects:      ${patternRedirects.length}`);
  console.log(`  Total:                  ${pathRedirects.length + queryRedirects.length}\n`);

  // Write path-based redirects for next.config.ts
  const redirectsPath = join(PROJECT_ROOT, "redirects.json");
  await writeFile(redirectsPath, JSON.stringify(pathRedirects, null, 2), "utf-8");
  console.log(`  Written: ${redirectsPath} (${pathRedirects.length} path redirects)`);

  // Write query param redirects as a simple ID→destination map for middleware
  const queryMap: Record<string, string> = {};
  for (const r of queryRedirects) {
    // Extract the ID from "/?p=123"
    const id = r.source.replace("/?p=", "");
    queryMap[id] = r.destination;
  }
  const queryMapPath = join(PROJECT_ROOT, "query-redirects.json");
  await writeFile(queryMapPath, JSON.stringify(queryMap, null, 2), "utf-8");
  console.log(`  Written: ${queryMapPath} (${queryRedirects.length} query redirects)`);

  // Write markdown report
  const reportPath = join(PROJECT_ROOT, "migration-redirects.md");
  const report = generateReport(
    postRedirects,
    queryRedirects,
    patternRedirects
  );
  await writeFile(reportPath, report, "utf-8");
  console.log(`  Written: ${reportPath}`);

  console.log("\n=== Redirect Generation Complete ===");
}

main().catch((e) => {
  console.error("FATAL:", e);
  process.exit(1);
});
