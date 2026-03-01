/**
 * Catch-all route for all WordPress pages.
 *
 * Route conflict prevention (Next.js App Router design):
 * - /app/blog/page.tsx and /app/blog/[slug]/page.tsx are static segments
 *   and ALWAYS take priority over this catch-all.
 * - This route will NOT match /blog or /blog/* — those are handled by
 *   their dedicated route files.
 * - This route handles both top-level pages (e.g., /about-us) and nested
 *   pages (e.g., /services/print-branding, /projects/aocc-trivandrum-...).
 */

import { notFound } from "next/navigation";
import { getPageBySlug, getPageStaticParams } from "@/lib/content";
import { buildMetadata, buildFaqJsonLd } from "@/lib/seo";

interface CatchAllPageProps {
  params: Promise<{ slug: string[] }>;
}

export async function generateStaticParams() {
  return getPageStaticParams();
}

export async function generateMetadata({ params }: CatchAllPageProps) {
  const { slug } = await params;
  const fullSlug = slug.join("/");
  const page = await getPageBySlug(fullSlug);
  if (!page) return { title: "Page Not Found" };

  return buildMetadata({
    title: page.title,
    excerpt: page.excerpt,
    path: page.fullSlug,
    seo: page.seo,
    images: page.images,
  });
}

export default async function CatchAllPage({ params }: CatchAllPageProps) {
  const { slug } = await params;
  const fullSlug = slug.join("/");
  const page = await getPageBySlug(fullSlug);
  if (!page) notFound();

  const faqJsonLd = buildFaqJsonLd(page.seo.faqSchema);

  return (
    <main className="pt-20">
      <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div dangerouslySetInnerHTML={{ __html: page.content }} />
        {faqJsonLd && (
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
          />
        )}
      </article>
    </main>
  );
}
