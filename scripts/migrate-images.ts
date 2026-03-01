/**
 * Phase 6: Smart Asset Pipeline — Image Migration Script
 *
 * Copies original media assets from the WordPress uploads directory
 * to /public/wp-content/uploads/, preserving the directory structure.
 *
 * This allows the existing content URLs (e.g., /wp-content/uploads/2025/09/image.webp)
 * to resolve directly from Next.js's /public directory without any URL rewriting.
 *
 * Rules:
 * - Year/month folders: Copy originals only. Skip WP-generated thumbnails
 *   matching the pattern -\d+x\d+\.(png|jpg|jpeg|webp)$ — UNLESS the
 *   thumbnail is directly referenced in content HTML (blog posts use
 *   WordPress-generated resized images in their markup).
 * - SVG files: Always copy (WP doesn't generate SVG thumbnails)
 * - Plugin folders: Follow the explicit copy/skip rules from the migration plan
 * - slider/ folder: Only copy root-level files (skip cache/ subfolder)
 *
 * Usage: npx tsx scripts/migrate-images.ts
 */

import { readdir, readFile, stat, copyFile, mkdir } from "fs/promises";
import { join, resolve, extname } from "path";

// ─── Configuration ────────────────────────────────────────────────────────────

const PROJECT_ROOT = resolve(__dirname, "..");
const SOURCE_DIR = join(
  PROJECT_ROOT,
  "impulse",
  "wp-content",
  "uploads"
);
const DEST_DIR = join(PROJECT_ROOT, "public", "wp-content", "uploads");

// Thumbnail regex: matches WP-generated resized images like -150x150.png, -1024x161.webp
const THUMBNAIL_REGEX = /-\d+x\d+\.(png|jpg|jpeg|webp)$/i;

// Plugin folders to explicitly SKIP
const SKIP_FOLDERS = new Set([
  "breakdance",
  "elementor",
  "rank-math",
  "astra-sites",
  "astra-docs",
  "ast-block-templates-json",
  "wpforms",
  "wpcf7_uploads",
  "ai-builder",
  "theplus-addons",
  "siteground-optimizer-assets",
]);

// Plugin folders to explicitly COPY (content images)
const COPY_PLUGIN_FOLDERS = new Set(["slider", "slider2"]);

// Year folders that contain content images
const YEAR_REGEX = /^\d{4}$/;

// ─── Content-referenced image whitelist ───────────────────────────────────────
//
// Blog posts (standard WP editor) embed WordPress-generated resized images
// (e.g., image-1024x427.webp) directly in their HTML. We must NOT skip these
// even though they match the thumbnail regex. We pre-scan all content to build
// a whitelist of referenced filenames.

const CONTENT_PAGES_DIR = join(PROJECT_ROOT, "content", "raw", "pages");
const CONTENT_POSTS_DIR = join(PROJECT_ROOT, "content", "raw", "posts");

/**
 * Scan all content JSON files and extract referenced image filenames
 * as a Set for O(1) lookups during the copy pass.
 * Returns filenames only (not full paths) since that's what we check
 * during the directory walk.
 */
async function buildContentImageWhitelist(): Promise<Set<string>> {
  const whitelist = new Set<string>();
  const srcRegex = /src=["']?\/wp-content\/uploads\/[^"'\s>]+["']?/g;
  const pathRegex = /\/wp-content\/uploads\/(.+?)["'\s>]/;

  for (const dir of [CONTENT_PAGES_DIR, CONTENT_POSTS_DIR]) {
    let files: string[];
    try {
      files = (await readdir(dir)).filter((f) => f.endsWith(".json"));
    } catch {
      continue;
    }

    for (const file of files) {
      const raw = await readFile(join(dir, file), "utf-8");
      const json = JSON.parse(raw);

      // Extract from content HTML
      const content: string = json.content || "";
      const matches = content.match(srcRegex) || [];
      for (const m of matches) {
        const pathMatch = m.match(pathRegex);
        if (pathMatch) {
          // Get just the filename from the path (e.g., "2025/11/image-1024x427.webp" → "image-1024x427.webp")
          const parts = pathMatch[1].split("/");
          whitelist.add(parts[parts.length - 1]);
        }
      }

      // Extract from images frontmatter array
      const images: string[] = json.images || [];
      for (const img of images) {
        const parts = img.split("/");
        whitelist.add(parts[parts.length - 1]);
      }
    }
  }

  return whitelist;
}

// ─── Stats ────────────────────────────────────────────────────────────────────

let copied = 0;
let skippedThumbnails = 0;
let skippedPluginFiles = 0;
let skippedCacheFiles = 0;
let whitelistedThumbnails = 0;
let totalBytesCopied = 0;
let totalBytesSkipped = 0;

// Populated before main copy pass
let contentImageWhitelist: Set<string>;

// ─── Helpers ──────────────────────────────────────────────────────────────────

function isThumbnail(fileName: string): boolean {
  // SVGs are never thumbnails
  if (extname(fileName).toLowerCase() === ".svg") return false;
  return THUMBNAIL_REGEX.test(fileName);
}

/**
 * Recursively copy files from source to dest directory.
 * @param skipThumbnails - Whether to skip WP-generated thumbnail files
 * @param skipCacheDirs - Whether to skip cache/ subdirectories
 */
async function copyDirectory(
  srcDir: string,
  destDir: string,
  skipThumbnails: boolean,
  skipCacheDirs: boolean
): Promise<void> {
  let entries: string[];
  try {
    entries = await readdir(srcDir);
  } catch {
    return;
  }

  for (const entry of entries) {
    const srcPath = join(srcDir, entry);
    const destPath = join(destDir, entry);
    const entryStat = await stat(srcPath);

    if (entryStat.isDirectory()) {
      // Skip cache directories if flag is set
      if (skipCacheDirs && entry.toLowerCase() === "cache") {
        const cacheFiles = await countFiles(srcPath);
        skippedCacheFiles += cacheFiles;
        continue;
      }
      await copyDirectory(srcPath, destPath, skipThumbnails, skipCacheDirs);
    } else if (entryStat.isFile()) {
      if (skipThumbnails && isThumbnail(entry)) {
        // Check if this thumbnail is referenced in content — if so, copy it anyway
        if (contentImageWhitelist.has(entry)) {
          whitelistedThumbnails++;
        } else {
          skippedThumbnails++;
          totalBytesSkipped += entryStat.size;
          continue;
        }
      }

      await mkdir(destDir, { recursive: true });
      await copyFile(srcPath, destPath);
      copied++;
      totalBytesCopied += entryStat.size;
    }
  }
}

/**
 * Count all files recursively in a directory.
 */
async function countFiles(dir: string): Promise<number> {
  let count = 0;
  let entries: string[];
  try {
    entries = await readdir(dir);
  } catch {
    return 0;
  }
  for (const entry of entries) {
    const fullPath = join(dir, entry);
    const s = await stat(fullPath);
    if (s.isDirectory()) {
      count += await countFiles(fullPath);
    } else {
      count++;
    }
  }
  return count;
}

/**
 * Count all files recursively and sum their sizes.
 */
async function countFilesAndSize(
  dir: string
): Promise<{ count: number; bytes: number }> {
  let count = 0;
  let bytes = 0;
  let entries: string[];
  try {
    entries = await readdir(dir);
  } catch {
    return { count: 0, bytes: 0 };
  }
  for (const entry of entries) {
    const fullPath = join(dir, entry);
    const s = await stat(fullPath);
    if (s.isDirectory()) {
      const sub = await countFilesAndSize(fullPath);
      count += sub.count;
      bytes += sub.bytes;
    } else {
      count++;
      bytes += s.size;
    }
  }
  return { count, bytes };
}

function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

// ─── Main ─────────────────────────────────────────────────────────────────────

async function main() {
  console.log("=== Phase 6: Smart Asset Pipeline ===\n");
  console.log(`  Source: ${SOURCE_DIR}`);
  console.log(`  Dest:   ${DEST_DIR}\n`);

  // Pre-scan content to find referenced images (including thumbnails used in blog posts)
  contentImageWhitelist = await buildContentImageWhitelist();
  console.log(
    `  Content image whitelist: ${contentImageWhitelist.size} unique filenames\n`
  );

  const topEntries = await readdir(SOURCE_DIR);

  for (const entry of topEntries) {
    const srcPath = join(SOURCE_DIR, entry);
    const destPath = join(DEST_DIR, entry);
    const entryStat = await stat(srcPath);

    if (!entryStat.isDirectory()) continue;

    // ── Year folders (2018, 2021, 2022, 2025, 2026) ──
    if (YEAR_REGEX.test(entry)) {
      console.log(`  Processing year folder: ${entry}/`);
      await copyDirectory(srcPath, destPath, true, false);
      continue;
    }

    // ── Plugin folders to SKIP ──
    if (SKIP_FOLDERS.has(entry)) {
      const { count, bytes } = await countFilesAndSize(srcPath);
      skippedPluginFiles += count;
      totalBytesSkipped += bytes;
      console.log(
        `  SKIP plugin folder: ${entry}/ (${count} files, ${formatBytes(bytes)})`
      );
      continue;
    }

    // ── Plugin folders to COPY ──
    if (COPY_PLUGIN_FOLDERS.has(entry)) {
      console.log(`  COPY plugin folder: ${entry}/`);
      // Skip cache subdirectories within plugin folders
      await copyDirectory(srcPath, destPath, false, true);
      continue;
    }

    // ── Unknown folder — warn and skip ──
    console.log(`  WARN: Unknown folder "${entry}/" — skipping`);
  }

  // ── Summary ──
  console.log("\n" + "=".repeat(50));
  console.log("  Asset Migration Summary");
  console.log("=".repeat(50));
  console.log(`  Files copied:              ${copied}`);
  console.log(
    `    (includes ${whitelistedThumbnails} content-referenced thumbnails)`
  );
  console.log(`  Thumbnails skipped:        ${skippedThumbnails}`);
  console.log(`  Plugin files skipped:      ${skippedPluginFiles}`);
  console.log(`  Cache files skipped:       ${skippedCacheFiles}`);
  console.log(
    `  Total skipped:             ${skippedThumbnails + skippedPluginFiles + skippedCacheFiles}`
  );
  console.log(`  Data copied:               ${formatBytes(totalBytesCopied)}`);
  console.log(`  Data saved (not copied):   ${formatBytes(totalBytesSkipped)}`);
  console.log("=".repeat(50));
}

main().catch((e) => {
  console.error("FATAL:", e);
  process.exit(1);
});
