import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { getAllPages, getPageBySlug, getChildPages } from "@/lib/content";
import { buildMetadata, buildFaqJsonLd } from "@/lib/seo";
import ServiceContactForm from "../ServiceContactForm";

interface ServicePageProps {
  params: Promise<{ slug: string }>;
}

/* Navigation categories for sidebar */
const serviceNav = [
  {
    category: "Print Branding",
    services: [
      { title: "Print Branding (Overview)", slug: "print-branding" },
      { title: "Glow Sign Boards", slug: "glow-sign-board" },
      { title: "LED Sign Boards", slug: "led-sign-boards" },
      { title: "Flex & Vinyl Printing", slug: "flex-and-vinyl-printing" },
      { title: "Digital Printing", slug: "digital-printing" },
      { title: "Corporate & Office Signage", slug: "corporate-office-and-factory-signage" },
      { title: "3D Signage", slug: "3d-signage" },
      { title: "One Way Vision Printing", slug: "one-way-vision-printing" },
      { title: "Stall Fabrication", slug: "stall-fabrication" },
    ],
  },
  {
    category: "MEP Design & Contracting",
    services: [
      { title: "MEP Design (Overview)", slug: "mep-design-contracting" },
      { title: "HVAC Design & Installation", slug: "hvac-design-and-installation" },
      { title: "Electrical System Design", slug: "electrical-system-design-implementation" },
      { title: "Plumbing Design & Contracting", slug: "plumbing-design-and-contracting" },
      { title: "Fire Fighting Design", slug: "fire-fighting-design-and-execution" },
    ],
  },
  {
    category: "Civil & Interior",
    services: [
      { title: "Turnkey Civil Interior (Overview)", slug: "turnkey-civil-interior-contractor" },
      { title: "Commercial Interior", slug: "commercial-interior-contractor" },
      { title: "Carpentry", slug: "carpentry" },
      { title: "Loose Furniture", slug: "loose-furniture" },
    ],
  },
];

export async function generateStaticParams() {
  const children = await getChildPages("services");
  return children.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: ServicePageProps) {
  const { slug } = await params;
  const page = await getPageBySlug(`services/${slug}`);
  if (!page) return { title: "Service Not Found" };
  return buildMetadata({
    title: page.title,
    excerpt: page.excerpt,
    path: page.fullSlug,
    seo: page.seo,
    images: page.images,
  });
}

/**
 * Extract structured content sections from raw HTML.
 * Returns: hero (h1 + subtitle), main body, images, testimonials, and FAQ.
 */
function parseServiceContent(html: string) {
  // Extract hero (h1 + first paragraph after it)
  const h1Match = html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/);
  const heroTitle = h1Match
    ? h1Match[1].replace(/<[^>]+>/g, "").trim()
    : "";

  // Get first paragraph after h1 as subtitle
  const afterH1 = h1Match ? html.slice(html.indexOf("</h1>") + 5) : html;
  const firstPMatch = afterH1.match(/<p[^>]*>([\s\S]*?)<\/p>/);
  const heroSubtitle = firstPMatch
    ? firstPMatch[1].replace(/<[^>]+>/g, "").trim()
    : "";

  // Extract all images
  const imageMatches = [...html.matchAll(/<img[^>]+src="([^"]+)"[^>]*alt="([^"]*)"[^>]*\/?>/g)];
  const images = imageMatches
    .map((m) => ({ src: m[1], alt: m[2] }))
    .filter((img) => !img.src.includes("contact-now") && !img.src.includes("know-more"));

  // Extract testimonials
  const testimonialMatches = [
    ...html.matchAll(
      /<div class="testimonial">[\s\S]*?<blockquote>([\s\S]*?)<\/blockquote>[\s\S]*?<cite>([\s\S]*?)<\/cite>[\s\S]*?<\/div>/g
    ),
  ];
  const testimonials = testimonialMatches.map((m) => ({
    quote: m[1].replace(/<[^>]+>/g, "").trim(),
    cite: m[2].replace(/<[^>]+>/g, "").trim().replace(/^,\s*/, ""),
  }));

  // Extract FAQ from faqSchema (more reliable than HTML)
  // We'll handle this via the page.seo.faqSchema in the component

  // Clean up the main body content:
  // Remove hero h1, sidebar nav links, contact form, duplicate sections, icon-boxes
  let body = html;

  // Remove the h1
  body = body.replace(/<h1[^>]*>[\s\S]*?<\/h1>/, "");

  // Remove the "Our Services" sidebar navigation blocks (repeated links)
  body = body.replace(/<h2>Our Services<\/h2>[\s\S]*?(?=<h2|$)/g, "");

  // Remove "Looking to scale" phone box
  body = body.replace(/<h2>Looking to scale[^<]*<\/h2>[\s\S]*?<p><a href="\/contact-us">Contact Now<\/a><\/p>/g, "");

  // Remove contact form sections
  body = body.replace(/<h[2-6]>Ready to Start Your Next Project\?<\/h[2-6]>[\s\S]*?<\/form>/g, "");
  body = body.replace(/<h6>Ready to Start[^<]*<\/h6>[\s\S]*$/g, "");
  body = body.replace(/<form[^>]*>[\s\S]*?<\/form>/g, "");

  // Remove icon-box contact details
  body = body.replace(/<h[3-4]>Contact Details<\/h[3-4]>[\s\S]*?(?=<h[2-6]|$)/g, "");
  body = body.replace(/<div class="icon-box">[\s\S]*?<\/div>/g, "");

  // Remove testimonial section (we render it separately)
  body = body.replace(/<h2>Customer Testimonials<\/h2>[\s\S]*?(?=<h2>FAQs|<h2>Our Services|$)/g, "");

  // Remove FAQ section (we render from schema)
  body = body.replace(/<h2>FAQs<\/h2>[\s\S]*?(?=<h2>|$)/g, "");

  // Remove empty link blocks (sidebar nav entries like <a href="/services/..."></a><p>Name</p>)
  body = body.replace(/<a href="\/services\/[^"]*"><\/a>\s*<p>[^<]*<\/p>/g, "");

  // Remove TODO comments
  body = body.replace(/<!--.*?-->/g, "");

  // Remove "Projects" / "Blogs & News" sections that reference homepage widgets
  body = body.replace(/<h2>Projects<\/h2>[\s\S]*?(?=<h2>Blogs|<h2>Ready|$)/g, "");
  body = body.replace(/<h2>Blogs & News<\/h2>[\s\S]*$/g, "");

  // Clean up leftover whitespace
  body = body.replace(/\n{3,}/g, "\n\n").trim();

  return { heroTitle, heroSubtitle, body, images, testimonials };
}

export default async function ServicePage({ params }: ServicePageProps) {
  const { slug } = await params;
  const page = await getPageBySlug(`services/${slug}`);
  if (!page) notFound();

  const { heroTitle, heroSubtitle, body, images, testimonials } =
    parseServiceContent(page.content);

  const faqItems = (page.seo.faqSchema?.mainEntity ?? []) as { name: string; acceptedAnswer: { text: string } }[];
  const faqJsonLd = buildFaqJsonLd(page.seo.faqSchema);
  const heroImage = page.images?.[0] ? `/${page.images[0]}` : null;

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
            right: "5%",
            width: "500px",
            height: "400px",
            borderRadius: "50%",
            background: "radial-gradient(circle, rgba(0,0,255,0.08), transparent 70%)",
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
              flexWrap: "wrap",
            }}
          >
            <Link
              href="/"
              className="blog-explore-link"
              style={{ color: "rgba(255,255,255,0.45)", textDecoration: "none" }}
            >
              Home
            </Link>
            <span style={{ color: "rgba(255,255,255,0.25)" }}>/</span>
            <Link
              href="/services"
              className="blog-explore-link"
              style={{ color: "rgba(255,255,255,0.45)", textDecoration: "none" }}
            >
              Services
            </Link>
            <span style={{ color: "rgba(255,255,255,0.25)" }}>/</span>
            <span style={{ color: "#ffffff", fontWeight: 600 }}>{page.title}</span>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: heroImage ? "1fr 1fr" : "1fr",
              gap: "48px",
              alignItems: "center",
            }}
            className="service-hero-grid"
          >
            <div>
              <h1
                style={{
                  fontSize: "clamp(1.75rem, 4vw, 2.75rem)",
                  fontWeight: 800,
                  color: "#ffffff",
                  lineHeight: "1.2",
                  marginBottom: "20px",
                  letterSpacing: "-0.02em",
                  fontFamily: "Inter, sans-serif",
                }}
              >
                {heroTitle || page.title}
              </h1>
              {heroSubtitle && (
                <p
                  style={{
                    fontSize: "1.05rem",
                    color: "rgba(255,255,255,0.55)",
                    lineHeight: "1.75",
                    maxWidth: "560px",
                    marginBottom: "28px",
                    fontFamily: "Inter, sans-serif",
                  }}
                >
                  {heroSubtitle}
                </p>
              )}
              <Link
                href="/contact-us"
                className="service-cta-btn"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  backgroundColor: "#0000ff",
                  color: "#ffffff",
                  padding: "14px 28px",
                  borderRadius: "8px",
                  fontWeight: 600,
                  fontSize: "0.95rem",
                  textDecoration: "none",
                  transition: "all 0.3s",
                  boxShadow: "0 8px 32px rgba(0,0,255,0.35)",
                  fontFamily: "Inter, sans-serif",
                }}
              >
                Get a Free Quote
              </Link>
            </div>

            {heroImage && (
              <div
                style={{
                  position: "relative",
                  aspectRatio: "4/3",
                  borderRadius: "16px",
                  overflow: "hidden",
                }}
              >
                <Image
                  src={heroImage}
                  alt={heroTitle || page.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 550px"
                  quality={85}
                  priority
                  style={{ objectFit: "cover" }}
                />
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Main Content + Sidebar */}
      <section style={{ padding: "64px 0 80px", backgroundColor: "#ffffff" }}>
        <div
          style={{
            maxWidth: "1200px",
            margin: "0 auto",
            padding: "0 24px",
            display: "grid",
            gridTemplateColumns: "280px 1fr",
            gap: "48px",
            alignItems: "start",
          }}
          className="service-content-grid"
        >
          {/* Sidebar */}
          <aside
            style={{
              position: "sticky",
              top: "96px",
              borderRadius: "16px",
              backgroundColor: "#f8f8fa",
              padding: "24px",
              border: "1px solid #eee",
            }}
            className="service-sidebar"
          >
            <h3
              style={{
                fontSize: "0.85rem",
                fontWeight: 700,
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                color: "#0000ff",
                marginBottom: "20px",
                fontFamily: "Inter, sans-serif",
              }}
            >
              Our Services
            </h3>
            {serviceNav.map((group) => (
              <div key={group.category} style={{ marginBottom: "20px" }}>
                <p
                  style={{
                    fontSize: "0.75rem",
                    fontWeight: 700,
                    color: "#999",
                    textTransform: "uppercase",
                    letterSpacing: "0.08em",
                    marginBottom: "8px",
                    fontFamily: "Inter, sans-serif",
                  }}
                >
                  {group.category}
                </p>
                <div style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
                  {group.services.map((svc) => (
                    <Link
                      key={svc.slug}
                      href={`/services/${svc.slug}`}
                      style={{
                        display: "block",
                        padding: "8px 12px",
                        borderRadius: "8px",
                        fontSize: "0.85rem",
                        fontWeight: svc.slug === slug ? 600 : 400,
                        color: svc.slug === slug ? "#0000ff" : "#555",
                        backgroundColor: svc.slug === slug ? "#f0f0ff" : "transparent",
                        textDecoration: "none",
                        transition: "all 0.2s",
                        fontFamily: "Inter, sans-serif",
                      }}
                      className="service-nav-link"
                    >
                      {svc.title}
                    </Link>
                  ))}
                </div>
              </div>
            ))}

            {/* Phone CTA */}
            <div
              style={{
                marginTop: "24px",
                padding: "20px",
                borderRadius: "12px",
                backgroundColor: "#0000ff",
                textAlign: "center",
              }}
            >
              <p
                style={{
                  color: "rgba(255,255,255,0.8)",
                  fontSize: "0.8rem",
                  marginBottom: "8px",
                  fontFamily: "Inter, sans-serif",
                }}
              >
                Need expert advice?
              </p>
              <a
                href="tel:+917304276161"
                style={{
                  color: "#ffffff",
                  fontWeight: 700,
                  fontSize: "1.1rem",
                  textDecoration: "none",
                  fontFamily: "Inter, sans-serif",
                }}
              >
                +91-7304276161
              </a>
            </div>
          </aside>

          {/* Main content */}
          <article>
            {/* Inline images at top */}
            {images.length > 0 && images.length <= 2 && (
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: images.length === 1 ? "1fr" : "1fr 1fr",
                  gap: "20px",
                  marginBottom: "40px",
                }}
                className="service-images-grid"
              >
                {images.slice(0, 2).map((img, i) => (
                  <div
                    key={i}
                    style={{
                      position: "relative",
                      aspectRatio: "16/10",
                      borderRadius: "16px",
                      overflow: "hidden",
                    }}
                  >
                    <Image
                      src={img.src}
                      alt={img.alt || page.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 400px"
                      quality={85}
                      style={{ objectFit: "cover" }}
                    />
                  </div>
                ))}
              </div>
            )}

            {/* Rendered HTML content */}
            <div
              className="service-content-body"
              dangerouslySetInnerHTML={{ __html: body }}
            />

            {/* Testimonials */}
            {testimonials.length > 0 && (
              <div style={{ marginTop: "56px" }}>
                <h2
                  style={{
                    fontSize: "1.5rem",
                    fontWeight: 800,
                    color: "#1a1a1a",
                    marginBottom: "24px",
                    fontFamily: "Inter, sans-serif",
                  }}
                >
                  Customer Testimonials
                </h2>
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
                    gap: "20px",
                  }}
                >
                  {testimonials.map((t, i) => (
                    <div
                      key={i}
                      style={{
                        backgroundColor: "#f8f8fa",
                        borderRadius: "16px",
                        padding: "28px",
                        border: "1px solid #f0f0f0",
                      }}
                    >
                      <svg
                        style={{ width: "28px", height: "28px", color: "rgba(0,0,255,0.2)", marginBottom: "12px" }}
                        fill="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                      </svg>
                      <p
                        style={{
                          fontSize: "0.9rem",
                          color: "#555",
                          lineHeight: "1.75",
                          marginBottom: "16px",
                          fontFamily: "Inter, sans-serif",
                        }}
                      >
                        &ldquo;{t.quote}&rdquo;
                      </p>
                      <p
                        style={{
                          fontSize: "0.85rem",
                          fontWeight: 600,
                          color: "#1a1a1a",
                          fontFamily: "Inter, sans-serif",
                        }}
                      >
                        {t.cite}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* FAQ Section */}
            {faqItems.length > 0 && (
              <div style={{ marginTop: "56px" }}>
                <h2
                  style={{
                    fontSize: "1.5rem",
                    fontWeight: 800,
                    color: "#1a1a1a",
                    marginBottom: "24px",
                    fontFamily: "Inter, sans-serif",
                  }}
                >
                  Frequently Asked Questions
                </h2>
                <div
                  style={{
                    borderRadius: "16px",
                    border: "1px solid #eee",
                    overflow: "hidden",
                    backgroundColor: "#ffffff",
                  }}
                >
                  {faqItems.map((faq, i) => (
                      <div key={i} className="faq-item">
                        <details>
                          <summary>{faq.name}</summary>
                          <div style={{ padding: "0 16px 16px" }}>
                            <p>{faq.acceptedAnswer.text}</p>
                          </div>
                        </details>
                      </div>
                    )
                  )}
                </div>
              </div>
            )}
          </article>
        </div>
      </section>

      {/* Contact Section */}
      <section
        style={{
          padding: "80px 0",
          backgroundColor: "#050510",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: "20%",
            right: "-10%",
            width: "500px",
            height: "500px",
            borderRadius: "50%",
            background: "radial-gradient(circle, rgba(0,0,255,0.06), transparent 70%)",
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
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "64px",
              alignItems: "start",
            }}
            className="projects-contact-grid"
          >
            {/* Left — Info */}
            <div>
              <p
                style={{
                  fontSize: "0.8rem",
                  fontWeight: 700,
                  letterSpacing: "0.15em",
                  textTransform: "uppercase",
                  color: "#93c5fd",
                  marginBottom: "16px",
                  fontFamily: "Inter, sans-serif",
                }}
              >
                Ready to Start Your Next Project?
              </p>
              <h2
                style={{
                  fontSize: "clamp(1.75rem, 4vw, 2.5rem)",
                  fontWeight: 800,
                  color: "#ffffff",
                  lineHeight: "1.2",
                  marginBottom: "20px",
                  fontFamily: "Inter, sans-serif",
                }}
              >
                Let&apos;s Bring Your Vision to Life
              </h2>

              <p
                style={{
                  fontSize: "1.05rem",
                  color: "rgba(255,255,255,0.55)",
                  lineHeight: "1.8",
                  marginBottom: "40px",
                  maxWidth: "480px",
                  fontFamily: "Inter, sans-serif",
                }}
              >
                Contact us today for a personalized consultation and quote.
              </p>

              <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
                {[
                  { label: "Email", value: "info@impulsebranding.in" },
                  { label: "Phone", value: "+91-7304276161" },
                  {
                    label: "Office",
                    value:
                      "10, Somanigram, Opp. Amrutnagar, Building #20, Ajit Glass Garden Road, Goregaon - W, Mumbai - 400104",
                  },
                ].map((item) => (
                  <div key={item.label} style={{ display: "flex", gap: "16px", alignItems: "flex-start" }}>
                    <div
                      style={{
                        width: "40px",
                        height: "40px",
                        borderRadius: "10px",
                        backgroundColor: "rgba(147,197,253,0.1)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        color: "#93c5fd",
                        flexShrink: 0,
                      }}
                    >
                      <svg
                        style={{ width: "18px", height: "18px" }}
                        fill="none"
                        stroke="currentColor"
                        strokeWidth={1.5}
                        viewBox="0 0 24 24"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                      </svg>
                    </div>
                    <div>
                      <p
                        style={{
                          fontSize: "0.8rem",
                          fontWeight: 600,
                          color: "rgba(255,255,255,0.4)",
                          marginBottom: "4px",
                          textTransform: "uppercase",
                          letterSpacing: "0.05em",
                          fontFamily: "Inter, sans-serif",
                        }}
                      >
                        {item.label}
                      </p>
                      <p
                        style={{
                          color: "rgba(255,255,255,0.8)",
                          fontSize: "0.95rem",
                          lineHeight: "1.6",
                          fontFamily: "Inter, sans-serif",
                        }}
                      >
                        {item.value}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right — Form */}
            <div
              style={{
                backgroundColor: "rgba(255,255,255,0.04)",
                border: "1px solid rgba(255,255,255,0.08)",
                borderRadius: "20px",
                padding: "40px",
              }}
            >
              <h3
                style={{
                  color: "#ffffff",
                  fontWeight: 700,
                  fontSize: "1.25rem",
                  marginBottom: "8px",
                  fontFamily: "Inter, sans-serif",
                }}
              >
                Get a Free Consultation
              </h3>
              <p
                style={{
                  color: "rgba(255,255,255,0.45)",
                  fontSize: "0.9rem",
                  marginBottom: "28px",
                  fontFamily: "Inter, sans-serif",
                }}
              >
                Fill in your details and we&apos;ll get back to you shortly.
              </p>
              <ServiceContactForm />
            </div>
          </div>
        </div>
      </section>

      {/* FAQ JSON-LD */}
      {faqJsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
        />
      )}
    </main>
  );
}
