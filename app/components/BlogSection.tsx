import Image from "next/image";
import Link from "next/link";
import { getAllPosts } from "@/lib/content";

export default async function BlogSection() {
  const posts = await getAllPosts();
  const recentPosts = posts.slice(0, 6);

  return (
    <section style={{
      padding: '80px 0',
      backgroundColor: '#ffffff'
    }}>
      <div style={{
        maxWidth: '1200px',
        margin: '0 auto',
        padding: '0 24px'
      }}>
        {/* Header */}
        <div style={{
          display: 'flex',
          alignItems: 'flex-end',
          justifyContent: 'space-between',
          marginBottom: '48px',
          flexWrap: 'wrap',
          gap: '16px'
        }}>
          <div>
            <p className="section-label" style={{
              color: '#0000ff',
              fontWeight: 600,
              fontSize: '0.875rem',
              textTransform: 'uppercase',
              letterSpacing: '0.1em',
              marginBottom: '12px',
              fontFamily: 'Inter, sans-serif'
            }}>Insights</p>
            <h2 className="section-title" style={{
              fontSize: 'clamp(1.875rem, 4vw, 3rem)',
              fontWeight: 800,
              color: '#1a1a1a',
              fontFamily: 'Inter, sans-serif'
            }}>
              Blogs &amp; News
            </h2>
          </div>
          <Link
            href="/blog"
            className="blog-explore-link hidden lg:flex"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              color: '#0000ff',
              fontWeight: 600,
              fontSize: '1rem',
              textDecoration: 'none',
              fontFamily: 'Inter, sans-serif'
            }}
          >
            Explore More
            <svg style={{ width: '16px', height: '16px' }} fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </div>

        {/* Blog Cards */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '24px'
        }}>
          {recentPosts.map((post) => {
            const featuredImage = post.images?.[0];
            return (
              <article
                key={post.slug}
                className="blog-card"
                style={{
                  backgroundColor: '#ffffff',
                  borderRadius: '16px',
                  overflow: 'hidden',
                  border: '1px solid #eeeeee',
                  transition: 'all 0.3s',
                  fontFamily: 'Inter, sans-serif'
                }}
              >
                <Link href={`/blog/${post.slug}`} className="blog-card-image-link" style={{
                  display: 'block',
                  position: 'relative',
                  aspectRatio: '16/9',
                  overflow: 'hidden'
                }}>
                  {featuredImage ? (
                    <Image
                      src={`/${featuredImage}`}
                      alt={post.title}
                      fill
                      className="blog-card-img"
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      style={{
                        objectFit: 'cover',
                        transition: 'transform 0.5s'
                      }}
                    />
                  ) : (
                    <div style={{
                      width: '100%',
                      height: '100%',
                      backgroundColor: '#f5f5f5',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center'
                    }}>
                      <svg style={{ width: '48px', height: '48px', color: '#cccccc' }} fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                    </div>
                  )}
                </Link>

                <div style={{ padding: '24px' }}>
                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    fontSize: '0.75rem',
                    color: '#999999',
                    marginBottom: '12px'
                  }}>
                    <span>Impulse Branding Solutions</span>
                    <span>&middot;</span>
                    <time dateTime={post.date}>
                      {new Date(post.date).toLocaleDateString("en-IN", {
                        year: "numeric",
                        month: "long",
                        day: "numeric",
                      })}
                    </time>
                  </div>
                  <Link href={`/blog/${post.slug}`} className="blog-card-title-link" style={{ textDecoration: 'none' }}>
                    <h3 className="line-clamp-2 blog-card-title" style={{
                      fontWeight: 700,
                      color: '#1a1a1a',
                      marginBottom: '12px',
                      lineHeight: '1.4',
                      transition: 'color 0.3s'
                    }}>
                      {post.title}
                    </h3>
                  </Link>
                  {post.excerpt && (
                    <p className="line-clamp-3" style={{
                      fontSize: '0.875rem',
                      color: '#666666',
                      lineHeight: '1.75',
                      marginBottom: '16px'
                    }}>{post.excerpt}</p>
                  )}
                  <Link
                    href={`/blog/${post.slug}`}
                    className="blog-read-more"
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '4px',
                      color: '#0000ff',
                      fontSize: '0.875rem',
                      fontWeight: 600,
                      textDecoration: 'none'
                    }}
                  >
                    Read more
                    <svg style={{ width: '14px', height: '14px' }} fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                    </svg>
                  </Link>
                </div>
              </article>
            );
          })}
        </div>

        {/* Mobile CTA */}
        <div className="lg:hidden" style={{
          marginTop: '40px',
          textAlign: 'center'
        }}>
          <Link
            href="/blog"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              color: '#0000ff',
              fontWeight: 600,
              fontSize: '1.125rem',
              textDecoration: 'none',
              fontFamily: 'Inter, sans-serif'
            }}
          >
            Explore More
            <svg style={{ width: '16px', height: '16px' }} fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
}
