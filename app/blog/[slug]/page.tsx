import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { getPostBySlug, getPostStaticParams, getAllPosts } from "@/lib/content";
import { buildMetadata } from "@/lib/seo";

interface BlogPostPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getPostStaticParams();
}

export async function generateMetadata({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) return { title: "Post Not Found" };

  return buildMetadata({
    title: post.title,
    excerpt: post.excerpt,
    path: `blog/${post.slug}`,
    seo: post.seo,
    images: post.images,
    date: post.date,
    modified: post.modified,
  });
}

function extractExcerpt(content: string, maxLength = 120): string {
  const text = content
    .replace(/<[^>]+>/g, "")
    .replace(/\s+/g, " ")
    .trim();
  if (text.length <= maxLength) return text;
  return text.slice(0, maxLength).replace(/\s+\S*$/, "") + "…";
}

function estimateReadTime(content: string): number {
  const text = content.replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim();
  const words = text.split(" ").length;
  return Math.max(1, Math.round(words / 200));
}

/* Gradient placeholders for posts without featured images */
const placeholderGradients = [
  "linear-gradient(135deg, #0a0a2e 0%, #0000ff 100%)",
  "linear-gradient(135deg, #0000cc 0%, #3333ff 100%)",
  "linear-gradient(135deg, #050520 0%, #1a1aff 100%)",
  "linear-gradient(135deg, #0000aa 0%, #4444ff 80%)",
  "linear-gradient(135deg, #000066 0%, #0000ff 100%)",
];

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) notFound();

  const allPosts = await getAllPosts();
  const currentIndex = allPosts.findIndex((p) => p.slug === slug);
  const relatedPosts = allPosts
    .filter((p) => p.slug !== slug)
    .slice(0, 3);

  const featuredImage = post.images?.[0];
  const readTime = estimateReadTime(post.content);
  const formattedDate = new Date(post.date).toLocaleDateString("en-IN", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <main>
      {/* Hero Section */}
      <section
        style={{
          position: "relative",
          backgroundColor: "#050510",
          padding: "140px 0 60px",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage: "radial-gradient(rgba(255,255,255,0.04) 1px, transparent 1px)",
            backgroundSize: "24px 24px",
            pointerEvents: "none",
          }}
        />
        <div
          style={{
            position: "absolute",
            top: "-20%",
            left: "50%",
            transform: "translateX(-50%)",
            width: "600px",
            height: "400px",
            borderRadius: "50%",
            background: "radial-gradient(circle, rgba(0,0,255,0.08), transparent 70%)",
            pointerEvents: "none",
          }}
        />

        <div style={{ position: "relative", maxWidth: "860px", margin: "0 auto", padding: "0 24px" }}>
          {/* Breadcrumb */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
              marginBottom: "32px",
              fontSize: "0.85rem",
              fontFamily: "Inter, sans-serif",
              flexWrap: "wrap",
            }}
          >
            <Link href="/" className="blog-explore-link" style={{ color: "rgba(255,255,255,0.45)", textDecoration: "none" }}>
              Home
            </Link>
            <span style={{ color: "rgba(255,255,255,0.25)" }}>/</span>
            <Link href="/blog" className="blog-explore-link" style={{ color: "rgba(255,255,255,0.45)", textDecoration: "none" }}>
              Blog
            </Link>
            <span style={{ color: "rgba(255,255,255,0.25)" }}>/</span>
            <span style={{ color: "#0000ff", fontWeight: 600 }}>
              {post.title.length > 40 ? post.title.slice(0, 40) + "…" : post.title}
            </span>
          </div>

          {/* Category badge */}
          {post.categories?.[0] && (
            <span
              style={{
                display: "inline-block",
                padding: "6px 16px",
                borderRadius: "100px",
                fontSize: "0.72rem",
                fontWeight: 700,
                backgroundColor: "rgba(0,0,255,0.15)",
                color: "#6666ff",
                fontFamily: "Inter, sans-serif",
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                marginBottom: "20px",
              }}
            >
              {post.categories[0]}
            </span>
          )}

          <h1
            style={{
              fontSize: "clamp(1.75rem, 4.5vw, 2.75rem)",
              fontWeight: 800,
              color: "#ffffff",
              lineHeight: "1.2",
              marginBottom: "24px",
              letterSpacing: "-0.02em",
              fontFamily: "Inter, sans-serif",
            }}
          >
            {post.title}
          </h1>

          {/* Meta row */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "20px",
              flexWrap: "wrap",
              fontSize: "0.88rem",
              color: "rgba(255,255,255,0.5)",
              fontFamily: "Inter, sans-serif",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
              <div
                style={{
                  width: "32px",
                  height: "32px",
                  borderRadius: "50%",
                  backgroundColor: "#0000ff",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "0.75rem",
                  fontWeight: 700,
                  color: "#fff",
                }}
              >
                IB
              </div>
              <span style={{ fontWeight: 600, color: "rgba(255,255,255,0.7)" }}>
                Impulse Branding Solutions
              </span>
            </div>
            <span style={{ color: "rgba(255,255,255,0.2)" }}>|</span>
            <time dateTime={post.date}>{formattedDate}</time>
            <span style={{ color: "rgba(255,255,255,0.2)" }}>|</span>
            <span>{readTime} min read</span>
          </div>
        </div>
      </section>

      {/* Featured Image */}
      {featuredImage ? (
        <section style={{ backgroundColor: "#f8f8fa", padding: "0" }}>
          <div style={{ maxWidth: "960px", margin: "0 auto", padding: "0 24px", transform: "translateY(-40px)" }}>
            <div
              style={{
                position: "relative",
                aspectRatio: "16/9",
                borderRadius: "20px",
                overflow: "hidden",
                boxShadow: "0 20px 60px rgba(0,0,0,0.15)",
              }}
            >
              <Image
                src={`/${featuredImage}`}
                alt={post.title}
                fill
                sizes="(max-width: 768px) 100vw, 960px"
                quality={90}
                priority
                style={{ objectFit: "cover" }}
              />
            </div>
          </div>
        </section>
      ) : (
        <div style={{ height: "40px", backgroundColor: "#f8f8fa" }} />
      )}

      {/* Article Content */}
      <section style={{ backgroundColor: "#f8f8fa", paddingBottom: "80px" }}>
        <div style={{ maxWidth: "780px", margin: "0 auto", padding: "0 24px" }}>
          <article
            className="blog-content-body"
            dangerouslySetInnerHTML={{ __html: post.content }}
          />

          {/* Tags */}
          {post.tags && post.tags.length > 0 && (
            <div style={{ display: "flex", gap: "8px", flexWrap: "wrap", marginTop: "40px", paddingTop: "32px", borderTop: "1px solid #eee" }}>
              {post.tags.map((tag) => (
                <span
                  key={tag}
                  style={{
                    padding: "6px 16px",
                    borderRadius: "100px",
                    fontSize: "0.78rem",
                    fontWeight: 600,
                    backgroundColor: "#f0f0ff",
                    color: "#0000ff",
                    fontFamily: "Inter, sans-serif",
                  }}
                >
                  {tag}
                </span>
              ))}
            </div>
          )}

          {/* Share / Navigation */}
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginTop: "48px",
              paddingTop: "32px",
              borderTop: "1px solid #eee",
              gap: "16px",
              flexWrap: "wrap",
            }}
          >
            <Link
              href="/blog"
              className="blog-explore-link"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
                color: "#0000ff",
                fontWeight: 600,
                fontSize: "0.9rem",
                fontFamily: "Inter, sans-serif",
                textDecoration: "none",
              }}
            >
              <svg style={{ width: "16px", height: "16px" }} fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
              </svg>
              Back to Blog
            </Link>
          </div>
        </div>
      </section>

      {/* Related Posts */}
      {relatedPosts.length > 0 && (
        <section style={{ padding: "80px 0", backgroundColor: "#ffffff" }}>
          <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 24px" }}>
            <div style={{ textAlign: "center", marginBottom: "48px" }}>
              <p
                style={{
                  fontSize: "0.8rem",
                  fontWeight: 700,
                  letterSpacing: "0.15em",
                  textTransform: "uppercase",
                  color: "#0000ff",
                  marginBottom: "12px",
                  fontFamily: "Inter, sans-serif",
                }}
              >
                Keep Reading
              </p>
              <h2
                style={{
                  fontSize: "clamp(1.75rem, 4vw, 2.5rem)",
                  fontWeight: 800,
                  color: "#1a1a1a",
                  lineHeight: "1.15",
                  fontFamily: "Inter, sans-serif",
                }}
              >
                Related Articles
              </h2>
            </div>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fill, minmax(340px, 1fr))",
                gap: "28px",
              }}
              className="blog-posts-grid"
            >
              {relatedPosts.map((rPost, idx) => {
                const rImage = rPost.images?.[0];
                const rExcerpt = rPost.excerpt || extractExcerpt(rPost.content);
                return (
                  <Link
                    key={rPost.slug}
                    href={`/blog/${rPost.slug}`}
                    className="blog-card"
                    style={{
                      display: "block",
                      borderRadius: "16px",
                      overflow: "hidden",
                      backgroundColor: "#ffffff",
                      textDecoration: "none",
                      transition: "all 0.3s",
                      boxShadow: "0 2px 12px rgba(0,0,0,0.05)",
                      border: "1px solid #f0f0f0",
                    }}
                  >
                    <div
                      className="blog-card-image-link"
                      style={{
                        position: "relative",
                        aspectRatio: "16/9",
                        overflow: "hidden",
                        backgroundColor: "#f0f0f0",
                      }}
                    >
                      {rImage ? (
                        <Image
                          src={`/${rImage}`}
                          alt={rPost.title}
                          fill
                          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 400px"
                          quality={80}
                          style={{ objectFit: "cover", transition: "transform 0.5s" }}
                          className="blog-card-img"
                        />
                      ) : (
                        <div
                          style={{
                            position: "absolute",
                            inset: 0,
                            background: placeholderGradients[idx % placeholderGradients.length],
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                          }}
                        >
                          <svg style={{ width: "40px", height: "40px", color: "rgba(255,255,255,0.3)" }} fill="none" stroke="currentColor" strokeWidth={1.2} viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
                          </svg>
                        </div>
                      )}
                    </div>

                    <div style={{ padding: "24px" }}>
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: "8px",
                          marginBottom: "12px",
                          fontSize: "0.78rem",
                          color: "#999999",
                          fontFamily: "Inter, sans-serif",
                        }}
                      >
                        <time dateTime={rPost.date}>
                          {new Date(rPost.date).toLocaleDateString("en-IN", {
                            year: "numeric",
                            month: "short",
                            day: "numeric",
                          })}
                        </time>
                      </div>
                      <h3
                        className="blog-card-title line-clamp-2"
                        style={{
                          fontSize: "1.05rem",
                          fontWeight: 700,
                          color: "#1a1a1a",
                          lineHeight: "1.4",
                          marginBottom: "10px",
                          fontFamily: "Inter, sans-serif",
                          transition: "color 0.2s",
                        }}
                      >
                        {rPost.title}
                      </h3>
                      <p
                        className="line-clamp-2"
                        style={{
                          color: "#777777",
                          fontSize: "0.88rem",
                          lineHeight: "1.7",
                          fontFamily: "Inter, sans-serif",
                        }}
                      >
                        {rExcerpt}
                      </p>
                    </div>
                  </Link>
                );
              })}
            </div>

            <div style={{ textAlign: "center", marginTop: "48px" }}>
              <Link
                href="/blog"
                className="blog-explore-link"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "8px",
                  padding: "14px 32px",
                  borderRadius: "10px",
                  backgroundColor: "#0000ff",
                  color: "#ffffff",
                  fontWeight: 700,
                  fontSize: "0.95rem",
                  fontFamily: "Inter, sans-serif",
                  textDecoration: "none",
                  transition: "all 0.3s",
                  boxShadow: "0 8px 32px rgba(0,0,255,0.25)",
                }}
              >
                View All Articles
                <svg style={{ width: "16px", height: "16px" }} fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
            </div>
          </div>
        </section>
      )}
    </main>
  );
}
