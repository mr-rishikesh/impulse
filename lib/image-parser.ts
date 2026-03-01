/**
 * Phase 6: Image URL Parser & Rewriter
 *
 * Utility functions for handling WordPress image URLs in content.
 *
 * URL mapping strategy:
 * - Phase 2 (normalize-content.ts) already converted absolute WordPress URLs
 *   (https://impulsebranding.in/wp-content/uploads/...) to relative paths
 *   (/wp-content/uploads/...).
 * - Phase 6 (migrate-images.ts) copies images to /public/wp-content/uploads/,
 *   so the existing relative URLs resolve directly via Next.js's /public serving.
 * - This module provides utilities for extracting image references from content
 *   and for future progressive enhancement (e.g., wrapping in next/image).
 */

// ─── URL extraction ───────────────────────────────────────────────────────────

/**
 * Pattern matching image src attributes pointing to wp-content/uploads.
 * Handles both quoted and unquoted src values in HTML content.
 */
const WP_IMAGE_SRC_REGEX =
  /src=["']?(\/wp-content\/uploads\/[^"'\s>]+)["']?/g;

/**
 * Extract all WordPress upload image URLs from an HTML content string.
 * Returns deduplicated array of relative paths.
 */
export function extractImageUrls(html: string): string[] {
  const urls = new Set<string>();
  let match: RegExpExecArray | null;
  const regex = new RegExp(WP_IMAGE_SRC_REGEX.source, "g");

  while ((match = regex.exec(html)) !== null) {
    urls.add(match[1]);
  }

  return Array.from(urls);
}

// ─── Image info ───────────────────────────────────────────────────────────────

/**
 * Parse a WordPress upload URL into its components.
 *
 * Example:
 *   "/wp-content/uploads/2025/09/hero-image.webp"
 *   → { year: "2025", month: "09", filename: "hero-image.webp", ext: "webp" }
 */
export interface WPImageInfo {
  /** Full relative path (e.g., "/wp-content/uploads/2025/09/hero.webp") */
  path: string;
  /** Year folder (e.g., "2025") or undefined for plugin folder images */
  year?: string;
  /** Month folder (e.g., "09") or undefined for plugin folder images */
  month?: string;
  /** Filename with extension */
  filename: string;
  /** File extension without dot (e.g., "webp", "png", "svg") */
  ext: string;
}

const WP_UPLOAD_PATH_REGEX =
  /^\/wp-content\/uploads\/(?:(\d{4})\/(\d{2})\/)?(.+)$/;

export function parseImagePath(url: string): WPImageInfo | null {
  const match = url.match(WP_UPLOAD_PATH_REGEX);
  if (!match) return null;

  const filename = match[3];
  const dotIndex = filename.lastIndexOf(".");
  const ext = dotIndex > 0 ? filename.slice(dotIndex + 1).toLowerCase() : "";

  return {
    path: url,
    year: match[1] || undefined,
    month: match[2] || undefined,
    filename,
    ext,
  };
}

// ─── Content verification ─────────────────────────────────────────────────────

/**
 * Check content HTML for any remaining absolute WordPress URLs that were
 * not normalized. Returns the found URLs (should be empty after Phase 2).
 */
export function findAbsoluteWPUrls(html: string): string[] {
  const regex = /https?:\/\/impulsebranding\.in\/wp-content\/uploads\/[^\s"'<>]+/g;
  const matches = html.match(regex);
  return matches ? Array.from(new Set(matches)) : [];
}
