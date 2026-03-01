/**
 * Phase 8: Final Migration Audit
 *
 * Comprehensive verification of the complete Next.js migration.
 * Outputs results to console and generates /migration-review.md.
 *
 * Usage: npx tsx scripts/audit-migration.ts
 */

import { readdir, readFile, stat, writeFile } from "fs/promises";
import { join, resolve } from "path";
import { existsSync } from "fs";

const PROJECT_ROOT = resolve(__dirname, "..");
const PAGES_DIR = join(PROJECT_ROOT, "content", "raw", "pages");
const POSTS_DIR = join(PROJECT_ROOT, "content", "raw", "posts");
const PUBLIC_DIR = join(PROJECT_ROOT, "public");
const BUILD_DIR = join(PROJECT_ROOT, ".next", "server", "app");

interface ContentData {
  id: number;
  slug: string;
  title: string;
  content: string;
  type: "page" | "post";
  date: string;
  modified: string;
  excerpt: string;
  parent: number;
  author: string;
  seo: {
    title: string;
    description: string;
    canonical: string;
    ogImage: string;
    focusKeyword: string;
    faqSchema: unknown;
    articleSchema: unknown;
  };
  images: string[];
  categories: string[];
  tags: string[];
  breakdanceSource: boolean;
  manualReviewNeeded: boolean;
  reviewNotes: string[];
}

// ── Helpers ───────────────────────────────────────────────────────────────────

async function loadAllContent(dir: string): Promise<ContentData[]> {
  const files = (await readdir(dir)).filter((f) => f.endsWith(".json"));
  const items: ContentData[] = [];
  for (const file of files) {
    const raw = await readFile(join(dir, file), "utf-8");
    items.push(JSON.parse(raw));
  }
  return items;
}

function findBuildHtml(dir: string): string[] {
  const results: string[] = [];
  if (!existsSync(dir)) return results;
  const entries = require("fs").readdirSync(dir, { withFileTypes: true });
  for (const entry of entries) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...findBuildHtml(full));
    } else if (entry.name.endsWith(".html")) {
      results.push(full);
    }
  }
  return results;
}

// ── Main Audit ────────────────────────────────────────────────────────────────

async function main() {
  console.log("=== Phase 8: Final Migration Audit ===\n");

  const pages = await loadAllContent(PAGES_DIR);
  const posts = await loadAllContent(POSTS_DIR);
  const allContent = [...pages, ...posts];

  // Build page parent lookup
  const pagesById = new Map<number, ContentData>();
  for (const p of pages) pagesById.set(p.id, p);

  function resolveFullSlug(item: ContentData): string {
    if (item.type === "post") return `blog/${item.slug}`;
    const segments = [item.slug];
    let current = item;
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

  const report: string[] = [];
  report.push("# Migration Review Report\n");
  report.push(`> Generated: ${new Date().toISOString()}\n`);
  report.push("---\n");

  // ── 1. MIGRATION STATISTICS ──
  console.log("1. Migration Statistics");
  const pageCount = pages.length;
  const postCount = posts.length;

  // Count images
  let imageCount = 0;
  const publicUploads = join(PUBLIC_DIR, "wp-content", "uploads");
  if (existsSync(publicUploads)) {
    const countFiles = (dir: string): number => {
      let count = 0;
      const entries = require("fs").readdirSync(dir, { withFileTypes: true });
      for (const e of entries) {
        if (e.isDirectory()) count += countFiles(join(dir, e.name));
        else count++;
      }
      return count;
    };
    imageCount = countFiles(publicUploads);
  }

  // Count redirects
  let pathRedirects = 0;
  let queryRedirects = 0;
  try {
    const rj = JSON.parse(await readFile(join(PROJECT_ROOT, "redirects.json"), "utf-8"));
    pathRedirects = rj.length;
  } catch {}
  try {
    const qj = JSON.parse(await readFile(join(PROJECT_ROOT, "query-redirects.json"), "utf-8"));
    queryRedirects = Object.keys(qj).length;
  } catch {}

  const stats = {
    pages: pageCount,
    posts: postCount,
    totalContent: pageCount + postCount,
    imagesCopied: imageCount,
    pathRedirects,
    queryRedirects,
    totalRedirects: pathRedirects + queryRedirects,
  };

  console.log(`  Pages: ${stats.pages}`);
  console.log(`  Posts: ${stats.posts}`);
  console.log(`  Images copied: ${stats.imagesCopied}`);
  console.log(`  Redirects: ${stats.totalRedirects} (${stats.pathRedirects} path + ${stats.queryRedirects} query)`);

  report.push("## 1. Migration Statistics\n");
  report.push("| Metric | Value |");
  report.push("|---|---|");
  report.push(`| Pages migrated | ${stats.pages} |`);
  report.push(`| Posts migrated | ${stats.posts} |`);
  report.push(`| Total content items | ${stats.totalContent} |`);
  report.push(`| Images copied to /public | ${stats.imagesCopied} |`);
  report.push(`| Path redirects (next.config.ts) | ${stats.pathRedirects} |`);
  report.push(`| Query param redirects (proxy.ts) | ${stats.queryRedirects} |`);
  report.push(`| Total redirects | ${stats.totalRedirects} |`);
  report.push("");

  // ── 2. ROUTE VERIFICATION ──
  console.log("\n2. Route Verification");
  const buildHtmlFiles = findBuildHtml(BUILD_DIR);
  const buildPaths = buildHtmlFiles.map((f) => {
    let p = f.replace(BUILD_DIR, "").replace(/\\/g, "/").replace(/^\//, "").replace(/\.html$/, "");
    // index → "" (root), blog/index → "blog", etc.
    if (p === "index") return "";
    return p.replace(/\/index$/, "");
  });

  let routesMissing: string[] = [];
  for (const item of allContent) {
    const fullSlug = resolveFullSlug(item);
    const expectedPath = fullSlug === "home" ? "" : fullSlug;
    if (!buildPaths.includes(expectedPath)) {
      routesMissing.push(`${item.type}:${item.slug} → expected "${expectedPath}"`);
    }
  }

  // Also check blog index
  const hasBlogIndex = buildPaths.includes("blog");

  console.log(`  Build HTML files: ${buildHtmlFiles.length}`);
  console.log(`  Blog index: ${hasBlogIndex ? "YES" : "MISSING"}`);
  console.log(`  Missing routes: ${routesMissing.length}`);
  for (const m of routesMissing) console.log(`    ${m}`);

  report.push("## 2. Route Verification\n");
  report.push(`- Total build HTML files: ${buildHtmlFiles.length}`);
  report.push(`- Blog index page: ${hasBlogIndex ? "Present" : "MISSING"}`);
  report.push(`- Missing routes: ${routesMissing.length}`);
  if (routesMissing.length > 0) {
    report.push("");
    for (const m of routesMissing) report.push(`  - ${m}`);
  }
  report.push("");

  // ── 3. IMAGE REFERENCE AUDIT ──
  console.log("\n3. Image Reference Audit");
  const allImageUrls = new Set<string>();
  const absoluteUrls: { slug: string; url: string }[] = [];

  for (const item of allContent) {
    // From content HTML
    const srcMatches = item.content.match(/src=["']?\/wp-content\/uploads\/[^"'\s>]+/g) || [];
    for (const m of srcMatches) {
      allImageUrls.add(m.replace(/^src=["']?/, ""));
    }
    // From images array
    for (const img of item.images) {
      allImageUrls.add(img.startsWith("/") ? img : "/" + img);
    }
    // Absolute URLs
    const absMatches = item.content.match(/https?:\/\/impulsebranding\.in\/[^\s"<>]+/g) || [];
    for (const m of absMatches) {
      absoluteUrls.push({ slug: item.slug, url: m });
    }
  }

  const missingImages: string[] = [];
  for (const url of [...allImageUrls].sort()) {
    if (!existsSync(join(PUBLIC_DIR, url))) {
      missingImages.push(url);
    }
  }

  console.log(`  Total image refs: ${allImageUrls.size}`);
  console.log(`  Existing: ${allImageUrls.size - missingImages.length}`);
  console.log(`  Missing: ${missingImages.length}`);
  for (const m of missingImages) console.log(`    MISSING: ${m}`);
  console.log(`  Absolute URLs remaining: ${absoluteUrls.length}`);
  for (const a of absoluteUrls) console.log(`    ${a.slug}: ${a.url}`);

  report.push("## 3. Broken Image Reference Report\n");
  report.push(`- Total unique image references in content: ${allImageUrls.size}`);
  report.push(`- Images present in /public: ${allImageUrls.size - missingImages.length}`);
  report.push(`- **Missing images: ${missingImages.length}**`);
  if (missingImages.length > 0) {
    report.push("");
    for (const m of missingImages) report.push(`  - \`${m}\``);
  }
  report.push(`- Absolute WordPress URLs remaining: ${absoluteUrls.length}`);
  report.push("");

  // ── 4. CONTENT QUALITY ──
  console.log("\n4. Content Quality");
  const todoItems: { slug: string; note: string }[] = [];
  const shortcodes: { slug: string; type: string; raw: string }[] = [];
  const emptyContent: string[] = [];

  for (const item of allContent) {
    // TODOs
    if (item.manualReviewNeeded && item.reviewNotes) {
      for (const note of item.reviewNotes) {
        todoItems.push({ slug: item.slug, note });
      }
    }

    // Shortcodes in content
    const scMatches = item.content.match(/\[(?:contact-form-7|wpforms|smartslider3)[^\]]*\]/g) || [];
    for (const m of scMatches) {
      const type = m.startsWith("[contact-form-7") ? "CF7" : m.startsWith("[wpforms") ? "WPForms" : "SmartSlider";
      shortcodes.push({ slug: item.slug, type, raw: m });
    }
    // Also check for TODO comments in content
    const todoInContent = item.content.match(/<!-- TODO: MANUAL REVIEW[^>]*-->/g) || [];
    for (const m of todoInContent) {
      const existing = todoItems.find((t) => t.slug === item.slug && m.includes(t.note.substring(0, 30)));
      if (!existing) {
        todoItems.push({ slug: item.slug, note: m });
      }
    }

    // Empty content
    if (!item.content.trim()) emptyContent.push(item.slug);
  }

  console.log(`  TODO items: ${todoItems.length}`);
  console.log(`  Shortcodes in content: ${shortcodes.length}`);
  console.log(`  Empty content: ${emptyContent.length}`);

  report.push("## 4. Manual Review Queue\n");
  report.push(`Total items needing manual review: **${todoItems.length}**\n`);
  if (todoItems.length > 0) {
    // Group by type
    const cf7 = todoItems.filter((t) => t.note.includes("Contact Form 7"));
    const slider = todoItems.filter((t) => t.note.includes("Smart Slider"));
    const other = todoItems.filter((t) => !t.note.includes("Contact Form 7") && !t.note.includes("Smart Slider"));

    if (cf7.length > 0) {
      report.push(`### Contact Form 7 (${cf7.length} occurrences)\n`);
      report.push("These pages contain Contact Form 7 shortcodes that need to be rebuilt as React components.\n");
      report.push("| Page | Note |");
      report.push("|---|---|");
      for (const t of cf7) report.push(`| \`${t.slug}\` | ${t.note.substring(0, 80)} |`);
      report.push("");
    }
    if (slider.length > 0) {
      report.push(`### Smart Slider (${slider.length} occurrences)\n`);
      report.push("| Page | Note |");
      report.push("|---|---|");
      for (const t of slider) report.push(`| \`${t.slug}\` | ${t.note.substring(0, 80)} |`);
      report.push("");
    }
    if (other.length > 0) {
      report.push(`### Other (${other.length} occurrences)\n`);
      report.push("| Page | Note |");
      report.push("|---|---|");
      for (const t of other) report.push(`| \`${t.slug}\` | ${t.note.substring(0, 80)} |`);
      report.push("");
    }
  }

  // ── 5. SEO COVERAGE ──
  console.log("\n5. SEO Coverage");
  let seoTitlePresent = 0;
  let seoDescPresent = 0;
  let faqSchemaPresent = 0;
  const seoMissingTitle: string[] = [];
  const seoMissingDesc: string[] = [];

  for (const item of allContent) {
    if (item.seo.title) {
      seoTitlePresent++;
    } else {
      seoMissingTitle.push(item.slug);
    }
    if (item.seo.description) {
      seoDescPresent++;
    } else {
      seoMissingDesc.push(item.slug);
    }
    if (item.seo.faqSchema) faqSchemaPresent++;
  }

  // Check build output for <title> tags
  let buildTitlesPresent = 0;
  let buildTitlesMissing: string[] = [];
  for (const htmlFile of buildHtmlFiles) {
    const relPath = htmlFile.replace(BUILD_DIR, "").replace(/\\/g, "/");
    if (relPath.includes("_not-found")) continue;
    try {
      const html = await readFile(htmlFile, "utf-8");
      if (html.includes("<title>")) {
        buildTitlesPresent++;
      } else {
        buildTitlesMissing.push(relPath);
      }
    } catch {}
  }

  console.log(`  SEO title (Rank Math): ${seoTitlePresent}/${allContent.length}`);
  console.log(`  SEO description (Rank Math): ${seoDescPresent}/${allContent.length}`);
  console.log(`  FAQ schema: ${faqSchemaPresent}/${allContent.length}`);
  console.log(`  Build <title> tags: ${buildTitlesPresent}/${buildHtmlFiles.length}`);
  console.log(`  Missing <title> in build: ${buildTitlesMissing.length}`);
  console.log(`  (Fallback to page title for ${seoMissingTitle.length} items without Rank Math title)`);

  report.push("## 5. SEO Coverage\n");
  report.push("| SEO Field | Present | Missing | Coverage |");
  report.push("|---|---|---|---|");
  report.push(`| Rank Math title | ${seoTitlePresent} | ${seoMissingTitle.length} | ${Math.round(seoTitlePresent / allContent.length * 100)}% |`);
  report.push(`| Rank Math description | ${seoDescPresent} | ${seoMissingDesc.length} | ${Math.round(seoDescPresent / allContent.length * 100)}% |`);
  report.push(`| FAQ structured data | ${faqSchemaPresent} | ${allContent.length - faqSchemaPresent} | ${Math.round(faqSchemaPresent / allContent.length * 100)}% |`);
  report.push(`| Build \`<title>\` tags | ${buildTitlesPresent} | ${buildTitlesMissing.length} | ${Math.round(buildTitlesPresent / buildHtmlFiles.length * 100)}% |`);
  report.push("");
  report.push("Pages/posts without Rank Math SEO title (using page title as fallback):\n");
  for (const s of seoMissingTitle) report.push(`- \`${s}\``);
  report.push("");

  // ── 6. REDIRECT COVERAGE ──
  console.log("\n6. Redirect Coverage");
  let redirectIssues: string[] = [];

  try {
    const redirects = JSON.parse(await readFile(join(PROJECT_ROOT, "redirects.json"), "utf-8"));
    const sources = new Set(redirects.map((r: { source: string }) => r.source));

    // Check post slug redirects
    for (const post of posts) {
      if (!sources.has(`/${post.slug}`)) {
        redirectIssues.push(`Post /${post.slug} → /blog/${post.slug} redirect missing`);
      }
    }

    // Check key pattern redirects
    const requiredPatterns = ["/blogs", "/category/:slug*", "/tag/:slug*", "/author/:slug*", "/feed"];
    for (const p of requiredPatterns) {
      if (!sources.has(p)) {
        redirectIssues.push(`Pattern redirect missing: ${p}`);
      }
    }

    // Check for slug conflicts (post slug matching a page slug)
    const pageSlugs = new Set(pages.map((p) => p.slug));
    for (const post of posts) {
      if (pageSlugs.has(post.slug)) {
        redirectIssues.push(`CONFLICT: Post slug "${post.slug}" matches a page slug`);
      }
    }
  } catch (e) {
    redirectIssues.push("Could not read redirects.json");
  }

  console.log(`  Issues: ${redirectIssues.length}`);
  for (const i of redirectIssues) console.log(`    ${i}`);

  report.push("## 6. Redirect Coverage\n");
  report.push(`- Path-based redirects: ${pathRedirects}`);
  report.push(`- Query param redirects: ${queryRedirects}`);
  report.push(`- Issues found: ${redirectIssues.length}`);
  if (redirectIssues.length > 0) {
    report.push("");
    for (const i of redirectIssues) report.push(`  - ${i}`);
  }
  report.push("");

  // ── 7. COMPONENTS TO BUILD MANUALLY ──
  report.push("## 7. Components to Build Manually\n");
  report.push("These components from the WordPress site need manual recreation:\n");
  report.push("1. **Navigation/Header/Footer** — Astra theme header/footer builder content does not migrate. Build as React components.");
  report.push("2. **Contact Forms** — Contact Form 7 instances (see Manual Review Queue above) need to be rebuilt using React Hook Form, Formspree, or similar.");
  report.push("3. **Smart Slider** — Slider images are migrated, but the slider UI must be rebuilt (Swiper, Embla Carousel, etc.).");
  report.push("4. **Blog Post Listing** — Pages with `<div class=\"posts-list\">` placeholders need dynamic post rendering.");
  report.push("5. **Testimonial Carousels** — Testimonial content is extracted as HTML, but the carousel/slider behavior needs to be rebuilt.");
  report.push("6. **FAQ Accordion** — FAQ content is in `<details>/<summary>` HTML which works natively, but may need styling.");
  report.push("7. **Google Maps** — Map embeds stored as `<div class=\"google-map\">` need a maps integration (Google Maps API or embed).");
  report.push("8. **Global Styles** — Astra/Breakdance CSS variables and layout styles need translation to Tailwind CSS config.");
  report.push("");

  // ── 8. DEPLOYMENT CHECKLIST ──
  report.push("## 8. Deployment Checklist\n");
  report.push("- [ ] Set `NEXT_PUBLIC_SITE_URL` environment variable to production domain");
  report.push("- [ ] Verify all images load on production domain");
  report.push("- [ ] Test redirects: `/{post-slug}` → `/blog/{post-slug}`");
  report.push("- [ ] Test redirects: `/?p={id}` → correct slug");
  report.push("- [ ] Test redirects: `/blogs` → `/blog`");
  report.push("- [ ] Submit new sitemap to Google Search Console");
  report.push("- [ ] Monitor 404s in Google Search Console for 30 days");
  report.push("- [ ] Verify structured data (FAQ) with Google Rich Results Test");
  report.push("- [ ] Test OpenGraph previews on social media platforms");
  report.push("- [ ] Build and manually review Contact Form replacements");
  report.push("- [ ] Build navigation/header/footer components");
  report.push("- [ ] Apply Tailwind CSS styling to match original design");
  report.push("- [ ] Set up DNS to point to new hosting");
  report.push("");

  // ── 9. FILE INVENTORY ──
  report.push("## 9. Project File Inventory\n");
  report.push("### Application Code\n");
  report.push("| File | Purpose |");
  report.push("|---|---|");
  report.push("| `app/page.tsx` | Homepage route with SEO + FAQ JSON-LD |");
  report.push("| `app/blog/page.tsx` | Blog index with static metadata |");
  report.push("| `app/blog/[slug]/page.tsx` | Blog post route with dynamic SEO |");
  report.push("| `app/[...slug]/page.tsx` | Catch-all page route with dynamic SEO + FAQ JSON-LD |");
  report.push("| `app/layout.tsx` | Root layout |");
  report.push("| `app/globals.css` | Global styles |");
  report.push("| `lib/content.ts` | Server-safe content loader with React cache() |");
  report.push("| `lib/seo.ts` | SEO metadata builder with fallback chain |");
  report.push("| `lib/image-parser.ts` | Image URL extraction utilities |");
  report.push("| `types/content.ts` | TypeScript type definitions |");
  report.push("| `proxy.ts` | Next.js 16 proxy for ?p=ID redirects |");
  report.push("| `next.config.ts` | Next.js config with path redirects |");
  report.push("");
  report.push("### Migration Scripts\n");
  report.push("| Script | Purpose |");
  report.push("|---|---|");
  report.push("| `scripts/normalize-content.ts` | Phase 2: DB → normalized JSON |");
  report.push("| `scripts/json-to-content.ts` | Phase 3: JSON → MDX conversion |");
  report.push("| `scripts/test-content-loader.ts` | Phase 4: Content loader tests |");
  report.push("| `scripts/migrate-images.ts` | Phase 6: Smart asset pipeline |");
  report.push("| `scripts/generate-redirects.ts` | Phase 7: Redirect map generator |");
  report.push("| `scripts/audit-migration.ts` | Phase 8: This audit script |");
  report.push("");
  report.push("### Content & Data\n");
  report.push("| Path | Count |");
  report.push("|---|---|");
  report.push(`| \`content/raw/pages/*.json\` | ${pageCount} files |`);
  report.push(`| \`content/raw/posts/*.json\` | ${postCount} files |`);
  report.push(`| \`content/pages/*.mdx\` | ${pageCount} files |`);
  report.push(`| \`content/posts/*.mdx\` | ${postCount} files |`);
  report.push(`| \`public/wp-content/uploads/\` | ${imageCount} files |`);
  report.push("| `redirects.json` | Path-based redirect map |");
  report.push("| `query-redirects.json` | Query param redirect map |");
  report.push("");

  // ── 10. KNOWN ISSUES ──
  report.push("## 10. Known Issues & Remaining TODOs\n");
  report.push(`1. **${todoItems.filter(t => t.note.includes("Contact Form 7")).length} Contact Form 7 instances** need manual rebuild as React components`);
  report.push(`2. **${todoItems.filter(t => t.note.includes("Smart Slider")).length} Smart Slider shortcode** — slider images migrated but UI needs rebuild`);
  report.push("3. **No styling** — All pages render raw HTML. Tailwind CSS styling matching the original Breakdance/Astra design must be done manually");
  report.push("4. **No navigation** — Header/footer/nav from Astra theme not migrated. Must be built as React components");
  report.push(`5. **${seoMissingTitle.length} pages/posts** missing Rank Math SEO title — using page title as fallback (functional but not optimized)`);
  report.push(`6. **${seoMissingDesc.length} pages/posts** missing Rank Math SEO description — using excerpt as fallback where available`);
  report.push("7. **Blog listing placeholder** — Pages with `posts-list` div need dynamic post rendering component");
  report.push("8. **Author field** — All posts have author `\"1\"` (numeric ID, not name). Author display needs mapping or manual setup");
  report.push("");

  // ── SUMMARY ──
  const allPass = routesMissing.length === 0 && missingImages.length === 0 && absoluteUrls.length === 0 && emptyContent.length === 0 && redirectIssues.length === 0;

  report.push("---\n");
  report.push("## Summary\n");
  report.push("| Check | Status |");
  report.push("|---|---|");
  report.push(`| Route coverage (${stats.totalContent} content → routes) | ${routesMissing.length === 0 ? "PASS" : "FAIL"} |`);
  report.push(`| Image references (${allImageUrls.size} refs) | ${missingImages.length === 0 ? "PASS" : "FAIL (" + missingImages.length + " missing)"} |`);
  report.push(`| Absolute URLs cleaned | ${absoluteUrls.length === 0 ? "PASS" : "FAIL (" + absoluteUrls.length + " remaining)"} |`);
  report.push(`| No empty content | ${emptyContent.length === 0 ? "PASS" : "FAIL (" + emptyContent.length + " empty)"} |`);
  report.push(`| SEO titles in build | ${buildTitlesMissing.length === 0 ? "PASS" : "WARN (" + buildTitlesMissing.length + " missing)"} |`);
  report.push(`| Redirect coverage | ${redirectIssues.length === 0 ? "PASS" : "FAIL (" + redirectIssues.length + " issues)"} |`);
  report.push(`| **Overall** | **${allPass ? "ALL CHECKS PASS" : "ISSUES FOUND"}** |`);
  report.push("");

  // Write report
  const reportPath = join(PROJECT_ROOT, "migration-review.md");
  await writeFile(reportPath, report.join("\n"), "utf-8");
  console.log(`\nReport written to: ${reportPath}`);

  console.log("\n" + "=".repeat(50));
  console.log(`  OVERALL: ${allPass ? "ALL CHECKS PASS" : "ISSUES FOUND — see report"}`);
  console.log("=".repeat(50));
}

main().catch((e) => {
  console.error("FATAL:", e);
  process.exit(1);
});
