/**
 * Phase 7: SEO Metadata Utility
 *
 * Maps Rank Math SEO data from the content JSON into Next.js Metadata objects.
 * Handles graceful fallbacks for missing fields.
 *
 * Fallback chain:
 *   title       → seo.title || page/post title
 *   description → seo.description || excerpt || ""
 *   canonical   → seo.canonical || self URL
 *   ogImage     → seo.ogImage || first image from images array || null
 */

import type { Metadata } from "next";
import type { SEOData } from "@/types/content";

const SITE_URL = "https://impulsebranding.in";

interface SEOInput {
  /** Page/post title (used as fallback) */
  title: string;
  /** Page/post excerpt (used as fallback for description) */
  excerpt: string;
  /** Full slug path for canonical URL (e.g., "services/print-branding" or "blog/some-post") */
  path: string;
  /** Rank Math SEO data from the content JSON */
  seo: SEOData;
  /** Image paths from the content (first is used as OG fallback) */
  images: string[];
  /** Optional: post date for article type */
  date?: string;
  /** Optional: post modified date for article type */
  modified?: string;
}

/**
 * Build a Next.js Metadata object from content SEO data.
 * Never throws — returns sensible defaults for all missing fields.
 */
export function buildMetadata(input: SEOInput): Metadata {
  const title = input.seo.title || input.title;
  const description = input.seo.description || input.excerpt || "";
  const canonicalPath = input.seo.canonical || `/${input.path}`;
  const canonical = canonicalPath.startsWith("http")
    ? canonicalPath
    : `${SITE_URL}${canonicalPath.startsWith("/") ? "" : "/"}${canonicalPath}`;

  // OG image: seo.ogImage → first content image → null
  const ogImage = resolveOgImage(input.seo.ogImage, input.images);

  const metadata: Metadata = {
    title,
    description: description || undefined,
    alternates: {
      canonical,
    },
    openGraph: {
      title,
      description: description || undefined,
      url: canonical,
      siteName: "Impulse Branding Solutions",
      locale: "en_IN",
      type: input.date ? "article" : "website",
      ...(ogImage
        ? {
            images: [
              {
                url: ogImage.startsWith("http")
                  ? ogImage
                  : `${SITE_URL}${ogImage}`,
              },
            ],
          }
        : {}),
    },
  };

  return metadata;
}

/**
 * Build JSON-LD structured data for FAQ pages.
 * Only generates output if faqSchema has a non-empty mainEntity array.
 */
export function buildFaqJsonLd(
  faqSchema: Record<string, unknown> | null
): Record<string, unknown> | null {
  if (!faqSchema) return null;

  const mainEntity = faqSchema.mainEntity;
  if (!Array.isArray(mainEntity) || mainEntity.length === 0) return null;

  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: mainEntity.map(
      (q: Record<string, unknown>) => ({
        "@type": "Question",
        name: q.name || "",
        acceptedAnswer: {
          "@type": "Answer",
          text:
            (q.acceptedAnswer as Record<string, unknown>)?.text || "",
        },
      })
    ),
  };
}

/**
 * Resolve the best available OG image URL.
 */
function resolveOgImage(
  seoOgImage: string,
  contentImages: string[]
): string | null {
  if (seoOgImage) {
    return seoOgImage.startsWith("/") ? seoOgImage : `/${seoOgImage}`;
  }
  if (contentImages.length > 0) {
    const first = contentImages[0];
    return first.startsWith("/") ? first : `/${first}`;
  }
  return null;
}
