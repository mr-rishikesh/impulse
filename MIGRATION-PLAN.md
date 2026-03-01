# WordPress → Next.js Migration Plan (Final)

> **Project:** Impulse Website
> **Date:** 2026-02-19
> **Status:** Plan finalized. Ready for Phase 0 execution.

---

## Project Context

- **Source Data:**
  - `/impulse` — WordPress root (Astra theme, Breakdance builder, plugins, uploads)
  - `/dbgf6cwxheafga.json` — 207 MB PHPMyAdmin relational JSON dump (44 tables, `yjt_` prefix)
- **Target Stack:** Next.js (App Router), TypeScript, Tailwind CSS
- **Content Strategy:** Hybrid HTML-first (progressive enhancement to MDX/React components over time)
- **Data Integrity:** Priority #1. Never lose or corrupt source data.

---

## Critical Rules

1. **STRICT PHASE ISOLATION:** Work in the exact phases outlined below. NEVER combine phases or jump ahead.
2. **HALT AND VERIFY:** At the end of EVERY phase, stop completely. Output results, explain what files were touched, and wait for explicit command to "Proceed to Phase X".
3. **IMMUTABILITY:** Never delete, modify, or move files in `/impulse` or `/dbgf6cwxheafga.json`. Treat them as read-only.
4. **SMALL COMMITS:** Write clean, modular, and reviewable code.
5. **UNKNOWN STATES:** If you encounter encrypted strings, deeply nested shortcodes, or broken JSON, do not guess. Add a `// TODO: MANUAL REVIEW — [Reason]` comment and skip gracefully.

---

## Technology & Plugin Inventory

| Component | Technology | Notes |
|-----------|-----------|-------|
| Theme | Astra | `theme.json`, customizer settings, header/footer builder |
| Page Builder | Breakdance 2.6.1 | Stores content in `_breakdance_data` postmeta as nested JSON |
| SEO | Rank Math Pro | Data in `yjt_rank_math_analytics_objects` + `rank_math_*` postmeta keys |
| Forms | Contact Form 7 + WPForms Lite | Will need manual rebuild as React components |
| Sliders | Smart Slider 3 | 5 DB tables (`yjt_nextend2_smartslider3_*`) |
| Legacy | Elementor tables present | From prior setup — ignore during migration |

---

## Database Structure (PHPMyAdmin JSON)

The export file is a **top-level JSON array**. Each element is an object:

```json
[
  {"type": "header", "version": "5.2.2", "comment": "Export to JSON plugin for PHPMyAdmin"},
  {"type": "database", "name": "dbgf6cwxheafga"},
  {"type": "table", "name": "yjt_posts", "database": "dbgf6cwxheafga", "data": [{row}, {row}, ...]},
  {"type": "table", "name": "yjt_postmeta", "database": "dbgf6cwxheafga", "data": [{row}, {row}, ...]},
  ...44 tables total
]
```

**Key tables for migration:**
- `yjt_posts` — Content, slugs, titles, post types, status
- `yjt_postmeta` — Breakdance data, Rank Math SEO, custom fields
- `yjt_terms` / `yjt_term_taxonomy` / `yjt_term_relationships` — Categories, tags
- `yjt_options` — Site settings, Breakdance global config
- `yjt_rank_math_analytics_objects` — SEO analytics data

---

## Upload Directory Structure

**Location:** `/impulse/wp-content/uploads/`
**Total:** ~2,385 files across year folders + 14 plugin folders

### Year folders (content images — MIGRATE):
| Year | Months | File Count |
|------|--------|-----------|
| 2018 | 08 | 5 |
| 2021 | 11 | 31 |
| 2022 | 01 | 11 |
| 2025 | 06-12 | 1,889 |
| 2026 | 01-02 | 70 |

### Plugin folders (decision matrix):
| Folder | Action | Reason |
|--------|--------|--------|
| `slider/` | **COPY** | Contains actual content images used in sliders |
| `slider2/` | **COPY** | Contains actual content images (f1.jpg, f2.jpg, etc.) |
| `breakdance/` | SKIP | CSS cache files — will be rebuilt in Next.js |
| `elementor/` | SKIP | Legacy Google Fonts (WOFF2) — not needed |
| `rank-math/` | SKIP | XML sitemaps — will be regenerated |
| `astra-sites/` | SKIP | Theme template assets |
| `astra-docs/` | SKIP | Documentation asset |
| `ast-block-templates-json/` | SKIP | JSON templates for Astra blocks |
| `wpforms/` | SKIP | Form config/cache |
| `wpcf7_uploads/` | SKIP | Contact form submissions |
| `ai-builder/` | SKIP | Build logs |
| `theplus-addons/` | SKIP | Minified CSS/JS cache |
| `siteground-optimizer-assets/` | SKIP | Empty/cache |

### Thumbnail skip regex:
```regex
-\d+x\d+\.(png|jpg|jpeg|webp)$
```
This matches all WordPress-generated resizes (e.g., `-150x150.png`, `-1024x161.png`, `-300x47.png`). SVG files are excluded (WordPress does not generate SVG thumbnails).

---

## Breakdance Content Extraction Strategy

Breakdance does **NOT** store rendered content in `post_content`. Instead:

1. `post_content` is either **empty** or contains only `[breakdance_block blockid="..."]`
2. Actual page content lives in `yjt_postmeta` → `_breakdance_data` meta key
3. The value is a **double-escaped JSON string** containing:
   ```json
   {
     "tree_json_string": "{\"root\": {\"id\": 1, \"data\": {...}, \"children\": [...]}}"
   }
   ```

### Extraction approach:
- Parse `_breakdance_data` → decode `tree_json_string` → walk the element tree
- Extract text content from text nodes, headings, paragraphs, buttons, etc.
- If the tree structure is too deeply nested or contains unknown element types: mark with `// TODO: MANUAL REBUILD — Complex Breakdance page [slug]`
- Preserve extracted HTML as-is for initial `dangerouslySetInnerHTML` rendering

### Shortcodes to handle:
| Shortcode | Action |
|-----------|--------|
| `[breakdance_block blockid="..."]` | Strip. Replace with `<!-- Breakdance block reference removed: blockid=X -->` |
| `[oxygen_component blockid="..."]` | Strip. Replace with `<!-- Oxygen component reference removed: blockid=X -->` |
| Other unknown shortcodes | Wrap in `<!-- TODO: MANUAL REVIEW — Unknown shortcode: [raw] -->` |

---

## Phase Plan

---

### PHASE 0: ENVIRONMENT SCAFFOLDING

**Task:** Create a stable, runnable Next.js foundation before any scripts or UI components are built.

**Requirements:**
- Scaffold a new Next.js project with App Router and TypeScript
- Verify or create `next.config.ts`, `tailwind.config.ts`, and `tsconfig.json`
- Install dependencies:
  - Core: `next`, `react`, `react-dom`, `typescript`
  - Styling: `tailwindcss`, `@tailwindcss/typography`, `postcss`, `autoprefixer`
  - MDX: `@next/mdx`, `@mdx-js/react`
  - Stream parsing: `stream-json` (for 207 MB DB file in Phase 2)
  - Utilities: `gray-matter` (frontmatter parsing)
- Ensure `npm run dev` starts without errors

**Output:** A clean, runnable Next.js skeleton.
**Files created/modified:** `package.json`, `next.config.ts`, `tailwind.config.ts`, `tsconfig.json`, `postcss.config.mjs`, `app/layout.tsx`, `app/page.tsx`
**Halt:** Stop and wait for approval.

---

### PHASE 1: DATA DISCOVERY & SCHEMA DETECTION (READ-ONLY)

**Task:** Map the relational PHPMyAdmin JSON dump and document the full data schema.

**Requirements:**
- Stream-read `/dbgf6cwxheafga.json` to identify all 44 table names and row counts
- Document the exact column structure of key tables:
  - `yjt_posts` — columns, post types present, post statuses
  - `yjt_postmeta` — all `_breakdance_*` keys, all `rank_math_*` keys, other significant meta
  - `yjt_terms` / `yjt_term_taxonomy` / `yjt_term_relationships` — taxonomy structure
  - `yjt_options` — Breakdance global settings, site URL, permalink structure
- Identify which posts are Breakdance-built (have `_breakdance_data` in postmeta) vs. standard WP content
- Map WP image upload URL patterns (site URL + `/wp-content/uploads/YYYY/MM/filename`)
- Identify Rank Math SEO fields and where they live
- Scan `/impulse/wp-content/uploads` to confirm asset structure

**Output:** Generate `/migration-analysis.md` documenting:
  - DB export format and table inventory
  - Field mapping: WP field → Next.js equivalent
  - Breakdance page list (post IDs that need tree extraction)
  - Standard content page list (post IDs with normal `post_content`)
  - Identified risks and edge cases
  - SEO field locations

**Files created:** `/migration-analysis.md`
**Halt:** Stop and wait for approval. Do not write app code.

---

### PHASE 2: NORMALIZATION EXTRACTOR SCRIPT (MEMORY-SAFE)

**Task:** Create `/scripts/normalize-content.ts` to parse, join, and clean data from the 207 MB DB export.

**Requirements:**

**Stream Parsing (Memory Safety):**
- Use `stream-json` to process `/dbgf6cwxheafga.json` — NEVER `JSON.parse()` the whole file
- The file is a top-level JSON array of objects
- Stream through the array, matching table objects by `"name"` field
- Extract and buffer only the tables needed: `yjt_posts`, `yjt_postmeta`, `yjt_terms`, `yjt_term_taxonomy`, `yjt_term_relationships`

**Relational Joins:**
- Join `yjt_posts` with `yjt_postmeta` on `post_id` to get SEO fields, Breakdance data, and custom fields
- Join with term tables to get categories and tags for each post

**Breakdance Content Extraction:**
- For posts where `_breakdance_data` exists in postmeta:
  - Parse the double-escaped JSON → decode `tree_json_string`
  - Walk the Breakdance element tree to extract text content (headings, paragraphs, text blocks, buttons, images)
  - If the tree is too complex or contains unknown element types: output what's extractable and add `// TODO: MANUAL REBUILD — Complex Breakdance page`
- For posts with standard `post_content`: use the HTML directly

**Shortcode Strategy:**
| Pattern | Action |
|---------|--------|
| `[breakdance_block blockid="..."]` | Strip → `<!-- Breakdance block reference removed: blockid=X -->` |
| `[oxygen_component blockid="..."]` | Strip → `<!-- Oxygen component reference removed: blockid=X -->` |
| `[contact-form-7 ...]` | Preserve as comment → `<!-- TODO: MANUAL REVIEW — Contact Form 7: [raw shortcode] -->` |
| `[wpforms ...]` | Preserve as comment → `<!-- TODO: MANUAL REVIEW — WPForms: [raw shortcode] -->` |
| `[smartslider3 ...]` | Preserve as comment → `<!-- TODO: MANUAL REVIEW — Smart Slider: [raw shortcode] -->` |
| Any other `[shortcode ...]` | Preserve as comment → `<!-- TODO: MANUAL REVIEW — Unknown shortcode: [raw] -->` |

**Filtering:**
- Only extract posts with `post_status = 'publish'`
- Only extract `post_type` in (`'post'`, `'page'`) — skip revisions, attachments, nav_menu_item, custom Breakdance templates unless they contain real content
- Ignore all legacy Elementor tables (`yjt_e_*`) completely

**Output Format:**
Each extracted item saved as a flat JSON file:
```json
{
  "id": 123,
  "slug": "about-us",
  "title": "About Us",
  "content": "<h1>About Us</h1><p>...</p>",
  "type": "page",
  "status": "publish",
  "date": "2025-06-15T10:30:00",
  "modified": "2025-12-01T14:00:00",
  "author": "admin",
  "excerpt": "...",
  "parent": 0,
  "menu_order": 0,
  "seo": {
    "title": "About Us | Impulse",
    "description": "...",
    "canonical": "https://...",
    "og_image": "..."
  },
  "categories": ["uncategorized"],
  "tags": [],
  "images": ["wp-content/uploads/2025/06/hero.png"],
  "breakdance_source": true,
  "manual_review_needed": false,
  "review_notes": []
}
```

**Output directories:**
- `/content/raw/pages/*.json`
- `/content/raw/posts/*.json`

**Files created:** `/scripts/normalize-content.ts`
**Halt:** Stop and wait for approval. User will run the script manually.

---

### PHASE 3: CONTENT ARCHITECTURE (HTML-FIRST)

**Task:** Design the static content layer for Next.js with strict typing.

**Requirements:**

**Type Definitions (`/types/content.ts`):**
```typescript
interface PageContent {
  slug: string;
  title: string;
  content: string;          // Raw HTML — rendered via dangerouslySetInnerHTML initially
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

interface PostContent {
  slug: string;
  title: string;
  content: string;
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

interface SEOData {
  title: string;
  description: string;
  canonical: string;
  ogImage: string;
}
```

**Conversion Script (`/scripts/json-to-content.ts`):**
- Reads flat JSON files from `/content/raw/pages/` and `/content/raw/posts/`
- Converts each to an `.mdx` file with YAML frontmatter + HTML body
- **CRITICAL:** Do NOT attempt to convert raw WordPress HTML into pure MDX components. Store the HTML payload as the MDX body wrapped in a raw HTML block. This prevents MDX compilation errors from messy WP markup.
- Target directories: `/content/pages/*.mdx` and `/content/posts/*.mdx`

**Files created:** `/types/content.ts`, `/scripts/json-to-content.ts`
**Halt:** Stop and wait for approval.

---

### PHASE 4: SERVER-SAFE CONTENT LOADER & CACHING

**Task:** Build the utility to feed content data to the App Router.

**Requirements:**
- Create `/lib/content.ts` with typed, cached functions:
  - `getAllPages(): Promise<PageContent[]>`
  - `getPageBySlug(slug: string): Promise<PageContent | undefined>`
  - `getAllPosts(): Promise<PostContent[]>`
  - `getPostBySlug(slug: string): Promise<PostContent | undefined>`
- Use React's `cache()` to wrap filesystem read operations — prevents redundant reads during static generation and development
- Handle missing fields gracefully (return `undefined`, never throw)
- Parse MDX frontmatter with `gray-matter`

**Files created:** `/lib/content.ts`
**Halt:** Stop and wait for approval.

---

### PHASE 5: NEXT.JS APP ROUTING

**Task:** Construct the dynamic routing structure using the App Router.

**Requirements:**

**Routes:**
| Route | File | Purpose |
|-------|------|---------|
| `/` | `/app/page.tsx` | Homepage |
| `/blog` | `/app/blog/page.tsx` | Blog index (lists all posts) |
| `/blog/[slug]` | `/app/blog/[slug]/page.tsx` | Individual blog post |
| `/*` (catch-all) | `/app/[...slug]/page.tsx` | All WP pages (supports nested paths like `/about/team`) |

**Conflict Prevention:**
- The `/app/blog/` directory is a **static segment** and will always take priority over the `[...slug]` catch-all. This is by Next.js App Router design — more specific routes win.
- The catch-all `[...slug]` will NOT match `/blog` or `/blog/anything` because those are handled by their dedicated route files.
- Document this in a code comment at the top of `[...slug]/page.tsx`.

**Static Generation:**
- Implement `generateStaticParams()` in both `/app/blog/[slug]/page.tsx` and `/app/[...slug]/page.tsx`
- Pull params from the cached content loader (Phase 4)

**Files created:** `/app/page.tsx`, `/app/blog/page.tsx`, `/app/blog/[slug]/page.tsx`, `/app/[...slug]/page.tsx`
**Halt:** Stop and wait for approval.

---

### PHASE 6: SMART ASSET PIPELINE

**Task:** Migrate media assets while discarding WordPress-generated bloat.

**Requirements:**

**Image Migration Script (`/scripts/migrate-images.ts`):**
- Source: `/impulse/wp-content/uploads/`
- Destination: `/public/images/wp-content/uploads/`
- Preserve the full directory structure for URL mapping

- **Year/month folders (2018-2026):** Copy only original images. Skip thumbnails matching:
  ```regex
  -\d+x\d+\.(png|jpg|jpeg|webp)$
  ```
  SVG files are always originals (WordPress doesn't generate SVG thumbnails) — copy all SVGs.

- **Plugin folders — explicit rules:**
  | Folder | Action |
  |--------|--------|
  | `slider/` | COPY (content images) |
  | `slider2/` | COPY (content images) |
  | `breakdance/` | SKIP (CSS cache) |
  | `elementor/` | SKIP (legacy fonts) |
  | `rank-math/` | SKIP (XML sitemaps) |
  | `astra-sites/` | SKIP (theme templates) |
  | `astra-docs/` | SKIP (docs) |
  | `ast-block-templates-json/` | SKIP (JSON templates) |
  | `wpforms/` | SKIP (form config) |
  | `wpcf7_uploads/` | SKIP (form submissions) |
  | `ai-builder/` | SKIP (build logs) |
  | `theplus-addons/` | SKIP (CSS/JS cache) |
  | `siteground-optimizer-assets/` | SKIP (empty/cache) |

- Output a summary: total files copied, total skipped, total size saved.

**URL Rewriter (`/lib/image-parser.ts`):**
- Find all WordPress image URLs in content strings (patterns like `https://domain.com/wp-content/uploads/2025/06/image.png`)
- Replace with local Next.js paths: `/images/wp-content/uploads/2025/06/image.png`
- Provide a utility to wrap images in `<Image />` from `next/image` where dimensions are known

**Files created:** `/scripts/migrate-images.ts`, `/lib/image-parser.ts`
**Halt:** Stop and wait for approval.

---

### PHASE 7: SEO & REDIRECT STRATEGY

**Task:** Ensure zero SEO equity is lost during migration.

**Requirements:**

**SEO Metadata (`/lib/seo.ts`):**
- Map extracted Rank Math SEO data into Next.js `Metadata` objects:
  ```typescript
  {
    title: rankMathTitle || postTitle,
    description: rankMathDescription || excerpt,
    openGraph: { title, description, images: [ogImage] },
    alternates: { canonical: rankMathCanonical || selfUrl }
  }
  ```
- Implement `generateMetadata()` in the dynamic route files from Phase 5
- Handle missing SEO fields gracefully (fall back to post title/excerpt)

**Redirect Map (`/scripts/generate-redirects.ts`):**
- Parse the WordPress permalink structure from `yjt_options` (`permalink_structure`)
- Generate redirects for common WordPress URL patterns:
  | Old Pattern | Redirect To | Type |
  |-------------|-------------|------|
  | `/?p=123` | `/actual-slug` | 301 |
  | `/category/name/` | `/blog?category=name` (or defined route) | 301 |
  | `/tag/name/` | `/blog?tag=name` (or defined route) | 301 |
  | `/YYYY/MM/DD/slug/` (date-based) | `/blog/slug` | 301 |
  | `/author/name/` | `/blog` (or defined route) | 301 |
  | `/feed/`, `/rss/` | Remove or redirect to sitemap | 301 |
- Output as an array compatible with `next.config.ts` `redirects()` function
- Output as a report: `/migration-redirects.md` listing all generated redirects for review

**Files created/modified:** `/lib/seo.ts`, `/scripts/generate-redirects.ts`, updated `next.config.ts`, updated route files with `generateMetadata`
**Halt:** Stop and wait for approval.

---

### PHASE 8: FINAL AUDIT & REVIEW

**Task:** Comprehensive analysis of the complete Next.js project.

**Requirements:**
- Verify all published pages/posts from WordPress have corresponding routes
- Check for broken image references (URLs that weren't rewritten)
- Scan MDX/content files for leftover Breakdance shortcodes or unprocessed `[shortcode]` patterns
- Verify all `generateStaticParams` return complete param lists
- Check that SEO metadata is populated for all routes
- Verify redirect map covers all legacy URL patterns
- List all `// TODO: MANUAL REVIEW` and `// TODO: MANUAL REBUILD` items

**Output:** Generate `/migration-review.md` containing:
  - Migration statistics (pages migrated, posts migrated, images copied, redirects generated)
  - Route verification checklist
  - Broken reference report
  - Manual rebuild queue (Breakdance pages that need UI recreation)
  - Components to build manually (forms, sliders, navigation)
  - Deployment checklist
  - Known issues and remaining TODOs

**Files created:** `/migration-review.md`
**Halt:** Migration complete.

---

## Post-Migration Manual Work (Out of Scope)

These items require manual design/development after the automated migration:

1. **Navigation/Header/Footer** — Astra theme header/footer won't migrate. Build as React components.
2. **Contact Forms** — Contact Form 7 and WPForms must be rebuilt (React Hook Form, Formspree, or similar).
3. **Sliders** — Smart Slider 3 content images are migrated, but the slider UI must be rebuilt (Swiper, Embla, etc.).
4. **Breakdance Pages** — Pages marked `MANUAL REBUILD` need their layouts recreated in React/Tailwind.
5. **WooCommerce** — If any ecommerce exists, it requires a separate strategy.
6. **Global Styles** — Astra/Breakdance CSS variables and global styles need translation to Tailwind config.
