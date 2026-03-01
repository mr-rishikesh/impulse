import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { getAllPosts } from "@/lib/content";

export const metadata: Metadata = {
  title: "Blogs & News | Impulse Branding Solutions",
  description:
    "Insights on print branding, civil contracting, MEP solutions, and interior fit-outs from Impulse Branding Solutions.",
  alternates: {
    canonical: "https://impulsebranding.in/blog",
  },
  openGraph: {
    title: "Blogs & News | Impulse Branding Solutions",
    description:
      "Insights on print branding, civil contracting, MEP solutions, and interior fit-outs from Impulse Branding Solutions.",
    url: "https://impulsebranding.in/blog",
    siteName: "Impulse Branding Solutions",
    locale: "en_IN",
    type: "website",
  },
};

function extractExcerpt(content: string, maxLength = 140): string {
  const text = content
    .replace(/<[^>]+>/g, "")
    .replace(/\s+/g, " ")
    .trim();
  if (text.length <= maxLength) return text;
  return text.slice(0, maxLength).replace(/\s+\S*$/, "") + "…";
}

/* Gradient placeholders for posts without featured images — cycles through brand-themed colours */
const placeholderGradients = [
  "linear-gradient(135deg, #0a0a2e 0%, #0000ff 100%)",
  "linear-gradient(135deg, #0000cc 0%, #3333ff 100%)",
  "linear-gradient(135deg, #050520 0%, #1a1aff 100%)",
  "linear-gradient(135deg, #0000aa 0%, #4444ff 80%)",
  "linear-gradient(135deg, #000066 0%, #0000ff 100%)",
];

function PlaceholderImage({ title, index, large }: { title: string; index: number; large?: boolean }) {
  const iconSize = large ? "56px" : "40px";
  const fontSize = large ? "1rem" : "0.8rem";
  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        background: placeholderGradients[index % placeholderGradients.length],
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: "12px",
        padding: "24px",
      }}
    >
      {/* Article icon */}
      <svg
        style={{ width: iconSize, height: iconSize, color: "rgba(255,255,255,0.35)" }}
        fill="none"
        stroke="currentColor"
        strokeWidth={1.2}
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z"
        />
      </svg>
      <span
        style={{
          color: "rgba(255,255,255,0.7)",
          fontSize,
          fontWeight: 600,
          fontFamily: "Inter, sans-serif",
          textAlign: "center",
          lineHeight: "1.4",
          maxWidth: "80%",
        }}
      >
        {title.length > 50 ? title.slice(0, 50) + "…" : title}
      </span>
    </div>
  );
}

export default async function BlogIndexPage() {
  const posts = await getAllPosts();

  return (
    <main>
      {/* Hero Section */}
      <section
        style={{
          position: "relative",
          backgroundColor: "#111827",
          padding: "140px 0 80px",
          overflow: "hidden",
        }}
      >
        {/* Dot pattern overlay */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage:
              "radial-gradient(rgba(255,255,255,0.04) 1px, transparent 1px)",
            backgroundSize: "24px 24px",
            pointerEvents: "none",
          }}
        />
        {/* Accent glow */}
        <div
          style={{
            position: "absolute",
            top: "-20%",
            left: "50%",
            transform: "translateX(-50%)",
            width: "600px",
            height: "400px",
            borderRadius: "50%",
            background:
              "radial-gradient(circle, rgba(0,0,255,0.08), transparent 70%)",
            pointerEvents: "none",
          }}
        />

        <div
          style={{
            position: "relative",
            maxWidth: "1200px",
            margin: "0 auto",
            padding: "0 24px",
          }}
        >
          {/* Breadcrumb */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
              marginBottom: "32px",
              fontSize: "0.85rem",
              fontFamily: "Inter, sans-serif",
            }}
          >
            <Link
              href="/"
              style={{
                color: "rgba(255,255,255,0.65)",
                textDecoration: "none",
              }}
              className="blog-explore-link"
            >
              Home
            </Link>
            <span style={{ color: "rgba(255,255,255,0.4)" }}>/</span>
            <span style={{ color: "#ffffff", fontWeight: 600 }}>
              Blogs &amp; News
            </span>
          </div>

          <h1
            style={{
              fontSize: "clamp(2rem, 5vw, 3.25rem)",
              fontWeight: 800,
              color: "#ffffff",
              lineHeight: "1.15",
              marginBottom: "20px",
              letterSpacing: "-0.02em",
              fontFamily: "Inter, sans-serif",
            }}
          >
            Blogs &amp; News
          </h1>
          <p
            style={{
              fontSize: "1.1rem",
              color: "rgba(255,255,255,0.75)",
              lineHeight: "1.75",
              maxWidth: "640px",
              fontFamily: "Inter, sans-serif",
            }}
          >
            Insights on print branding, civil contracting, MEP solutions, and
            interior fit-outs from Impulse Branding Solutions.
          </p>

          {/* Stats */}
          <div
            style={{
              display: "flex",
              gap: "40px",
              marginTop: "40px",
              flexWrap: "wrap",
            }}
          >
            <div>
              <span
                style={{
                  fontSize: "2rem",
                  fontWeight: 800,
                  color: "#ffffff",
                  fontFamily: "Inter, sans-serif",
                }}
              >
                {posts.length}+
              </span>
              <div
                style={{
                  fontSize: "0.85rem",
                  color: "rgba(255,255,255,0.7)",
                  marginTop: "4px",
                  fontWeight: 500,
                  fontFamily: "Inter, sans-serif",
                }}
              >
                Articles Published
              </div>
            </div>
            <div>
              <span
                style={{
                  fontSize: "2rem",
                  fontWeight: 800,
                  color: "#ffffff",
                  fontFamily: "Inter, sans-serif",
                }}
              >
                5+
              </span>
              <div
                style={{
                  fontSize: "0.85rem",
                  color: "rgba(255,255,255,0.7)",
                  marginTop: "4px",
                  fontWeight: 500,
                  fontFamily: "Inter, sans-serif",
                }}
              >
                Industry Topics
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Blog Grid */}
      <section
        style={{
          padding: "80px 0 100px",
          backgroundColor: "#f8f8fa",
        }}
      >
        <div
          style={{
            maxWidth: "1200px",
            margin: "0 auto",
            padding: "0 24px",
          }}
        >
          {/* Featured Post (first post, large card) */}
          {posts.length > 0 && (
            <Link
              href={`/blog/${posts[0].slug}`}
              className="blog-card blog-featured-card"
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: "0",
                borderRadius: "20px",
                overflow: "hidden",
                backgroundColor: "#ffffff",
                textDecoration: "none",
                marginBottom: "48px",
                transition: "box-shadow 0.3s",
                boxShadow: "0 2px 12px rgba(0,0,0,0.06)",
              }}
            >
              {/* Featured Image */}
              <div
                style={{
                  position: "relative",
                  minHeight: "340px",
                  backgroundColor: "#f0f0f0",
                  overflow: "hidden",
                }}
              >
                {posts[0].images?.[0] ? (
                  <Image
                    src={`/${posts[0].images[0]}`}
                    alt={posts[0].title}
                    fill
                    sizes="(max-width: 768px) 100vw, 600px"
                    quality={85}
                    style={{
                      objectFit: "cover",
                      transition: "transform 0.5s",
                    }}
                    className="blog-card-img"
                  />
                ) : (
                  <PlaceholderImage title={posts[0].title} index={0} large />
                )}
                {/* Featured badge */}
                <div
                  style={{
                    position: "absolute",
                    top: "20px",
                    left: "20px",
                    zIndex: 2,
                  }}
                >
                  <span
                    style={{
                      display: "inline-block",
                      padding: "6px 16px",
                      borderRadius: "100px",
                      fontSize: "0.75rem",
                      fontWeight: 700,
                      backgroundColor: "#0000ff",
                      color: "#ffffff",
                      fontFamily: "Inter, sans-serif",
                      letterSpacing: "0.05em",
                      textTransform: "uppercase",
                    }}
                  >
                    Featured
                  </span>
                </div>
              </div>

              {/* Featured Content */}
              <div
                style={{
                  padding: "40px 36px",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "center",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "12px",
                    marginBottom: "16px",
                    fontSize: "0.8rem",
                    color: "#888888",
                    fontFamily: "Inter, sans-serif",
                  }}
                >
                  <span style={{ fontWeight: 600 }}>
                    Impulse Branding Solutions
                  </span>
                  <span>·</span>
                  <time dateTime={posts[0].date}>
                    {new Date(posts[0].date).toLocaleDateString("en-IN", {
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    })}
                  </time>
                </div>
                <h2
                  className="blog-card-title"
                  style={{
                    fontSize: "clamp(1.25rem, 2.5vw, 1.65rem)",
                    fontWeight: 700,
                    color: "#1a1a1a",
                    lineHeight: "1.35",
                    marginBottom: "16px",
                    fontFamily: "Inter, sans-serif",
                    transition: "color 0.2s",
                  }}
                >
                  {posts[0].title}
                </h2>
                <p
                  className="line-clamp-3"
                  style={{
                    color: "#666666",
                    fontSize: "0.95rem",
                    lineHeight: "1.75",
                    marginBottom: "24px",
                    fontFamily: "Inter, sans-serif",
                  }}
                >
                  {posts[0].excerpt ||
                    extractExcerpt(posts[0].content, 200)}
                </p>
                <span
                  className="blog-read-more"
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "6px",
                    color: "#0000ff",
                    fontWeight: 600,
                    fontSize: "0.9rem",
                    fontFamily: "Inter, sans-serif",
                  }}
                >
                  Read Full Article
                  <svg
                    style={{ width: "16px", height: "16px" }}
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2}
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M17 8l4 4m0 0l-4 4m4-4H3"
                    />
                  </svg>
                </span>
              </div>
            </Link>
          )}

          {/* Remaining Posts Grid */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(340px, 1fr))",
              gap: "28px",
            }}
            className="blog-posts-grid"
          >
            {posts.slice(1).map((post) => {
              const featuredImage = post.images?.[0];
              const excerpt =
                post.excerpt || extractExcerpt(post.content);

              return (
                <Link
                  key={post.slug}
                  href={`/blog/${post.slug}`}
                  className="blog-card"
                  style={{
                    display: "block",
                    borderRadius: "16px",
                    overflow: "hidden",
                    backgroundColor: "#ffffff",
                    textDecoration: "none",
                    transition: "all 0.3s",
                    boxShadow: "0 2px 12px rgba(0,0,0,0.05)",
                  }}
                >
                  {/* Image */}
                  <div
                    className="blog-card-image-link"
                    style={{
                      position: "relative",
                      aspectRatio: "16/9",
                      overflow: "hidden",
                      backgroundColor: "#f0f0f0",
                    }}
                  >
                    {featuredImage ? (
                      <Image
                        src={`/${featuredImage}`}
                        alt={post.title}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 400px"
                        quality={80}
                        style={{
                          objectFit: "cover",
                          transition: "transform 0.5s",
                        }}
                        className="blog-card-img"
                      />
                    ) : (
                      <PlaceholderImage title={post.title} index={posts.indexOf(post)} />
                    )}
                  </div>

                  {/* Content */}
                  <div style={{ padding: "24px" }}>
                    {/* Meta */}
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
                      <span style={{ fontWeight: 600 }}>
                        Impulse Branding Solutions
                      </span>
                      <span>·</span>
                      <time dateTime={post.date}>
                        {new Date(post.date).toLocaleDateString("en-IN", {
                          year: "numeric",
                          month: "short",
                          day: "numeric",
                        })}
                      </time>
                    </div>

                    {/* Title */}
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
                      {post.title}
                    </h3>

                    {/* Excerpt */}
                    <p
                      className="line-clamp-2"
                      style={{
                        color: "#777777",
                        fontSize: "0.88rem",
                        lineHeight: "1.7",
                        marginBottom: "16px",
                        fontFamily: "Inter, sans-serif",
                      }}
                    >
                      {excerpt}
                    </p>

                    {/* Read More */}
                    <span
                      className="blog-read-more"
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: "4px",
                        color: "#0000ff",
                        fontWeight: 600,
                        fontSize: "0.85rem",
                        fontFamily: "Inter, sans-serif",
                      }}
                    >
                      Read more
                      <svg
                        style={{ width: "14px", height: "14px" }}
                        fill="none"
                        stroke="currentColor"
                        strokeWidth={2}
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M9 5l7 7-7 7"
                        />
                      </svg>
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>
    </main>
  );
}
