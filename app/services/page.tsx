import Image from "next/image";
import Link from "next/link";
import { getPageBySlug, getChildPages } from "@/lib/content";
import { buildMetadata } from "@/lib/seo";

export async function generateMetadata() {
  const page = await getPageBySlug("services");
  if (!page) return { title: "Services | Impulse Branding Solutions" };
  return buildMetadata({
    title: page.title,
    excerpt: "Print branding, turnkey civil contracting, MEP design & contracting, and interior fit-outs — all under one roof.",
    path: "services",
    seo: page.seo,
    images: page.images,
  });
}

/* 3 main categories with their sub-services */
const serviceCategories = [
  {
    title: "Print Branding",
    description:
      "LED signs, glow boards, vinyl, flex, and wide-format printing — helping businesses enhance visibility and brand recall.",
    image: "/wp-content/uploads/2025/09/print-branding.webp",
    href: "/services/print-branding",
    services: [
      { title: "Glow Sign Boards", slug: "glow-sign-board" },
      { title: "LED Sign Boards", slug: "led-sign-boards" },
      { title: "Flex & Vinyl Printing", slug: "flex-and-vinyl-printing" },
      { title: "Digital Printing", slug: "digital-printing" },
      { title: "Corporate, Office & Factory Signage", slug: "corporate-office-and-factory-signage" },
      { title: "3D Signage", slug: "3d-signage" },
      { title: "One Way Vision Printing", slug: "one-way-vision-printing" },
      { title: "Stall Fabrication", slug: "stall-fabrication" },
    ],
  },
  {
    title: "MEP Design & Contracting",
    description:
      "Integrated mechanical, electrical, and plumbing solutions — ensuring safety, compliance, and efficiency for commercial infrastructure.",
    image: "/wp-content/uploads/2025/09/mep-design-and-contracting.webp",
    href: "/services/mep-design-contracting",
    services: [
      { title: "HVAC Design & Installation", slug: "hvac-design-and-installation" },
      { title: "Electrical System Design", slug: "electrical-system-design-implementation" },
      { title: "Plumbing Design & Contracting", slug: "plumbing-design-and-contracting" },
      { title: "Fire Fighting Design & Execution", slug: "fire-fighting-design-and-execution" },
    ],
  },
  {
    title: "Civil & Interior",
    description:
      "End-to-end commercial construction, interiors, and furniture — from design coordination to complete finishing.",
    image: "/wp-content/uploads/2025/09/turnkey-civil-contracting.webp",
    href: "/services/turnkey-civil-interior-contractor",
    services: [
      { title: "Commercial Interior Contractor", slug: "commercial-interior-contractor" },
      { title: "Carpentry", slug: "carpentry" },
      { title: "Loose Furniture", slug: "loose-furniture" },
    ],
  },
];

const featuredProjects = [
  {
    title: "LED Banner Setup at Reliance Trends Ahmedabad",
    category: "Print Branding",
    image: "/wp-content/uploads/2025/09/reliance-trends-led-banner-work.webp",
    href: "/projects/custom-led-banners-reliance-trends",
  },
  {
    title: "AOCC Project Office in Trivandrum",
    category: "Turnkey Civil Work",
    image: "/wp-content/uploads/2025/09/Civil-MEP-Renovation-Works-AOCC-Project-Office-in-Trivandrum.webp",
    href: "/projects/aocc-trivandrum-civil-mep-renovation",
  },
  {
    title: "Lucknow Airport – Arrival (Duty Free)",
    category: "Interior Fit out & Furniture",
    image: "/wp-content/uploads/2025/09/Lucknow-Airport-Arrival.webp",
    href: "/projects/lucknow-airport-duty-free-fitout",
  },
];

export default async function ServicesPage() {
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
        {/* Dot pattern */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage: "radial-gradient(rgba(255,255,255,0.04) 1px, transparent 1px)",
            backgroundSize: "24px 24px",
            pointerEvents: "none",
          }}
        />
        {/* Accent glow */}
        <div
          style={{
            position: "absolute",
            top: "-20%",
            right: "10%",
            width: "500px",
            height: "400px",
            borderRadius: "50%",
            background: "radial-gradient(circle, rgba(0,0,255,0.1), transparent 70%)",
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
              className="blog-explore-link"
              style={{ color: "rgba(255,255,255,0.65)", textDecoration: "none" }}
            >
              Home
            </Link>
            <span style={{ color: "rgba(255,255,255,0.4)" }}>/</span>
            <span style={{ color: "#ffffff", fontWeight: 600 }}>Services</span>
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
            Your One-Stop Solution for{" "}
            <span style={{ color: "#93c5fd" }}>
              Branding, Interiors &amp; Construction
            </span>
          </h1>
          <p
            style={{
              fontSize: "1.1rem",
              color: "rgba(255,255,255,0.75)",
              lineHeight: "1.75",
              maxWidth: "680px",
              fontFamily: "Inter, sans-serif",
            }}
          >
            We specialize in print branding, turnkey civil contracting, integrated MEP
            systems, and interior fit-outs — delivering seamless, end-to-end project
            solutions with excellence.
          </p>

          {/* Stats row */}
          <div style={{ display: "flex", gap: "48px", marginTop: "48px", flexWrap: "wrap" }}>
            {[
              { value: "2000+", label: "Projects Delivered" },
              { value: "25+", label: "Years Experience" },
              { value: "18+", label: "Specialized Services" },
              { value: "Pan-India", label: "Presence & Execution" },
            ].map((stat) => (
              <div key={stat.label}>
                <span
                  style={{
                    fontSize: "2rem",
                    fontWeight: 800,
                    color: "#ffffff",
                    fontFamily: "Inter, sans-serif",
                  }}
                >
                  {stat.value}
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
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Expertise — Category Cards */}
      <section style={{ padding: "80px 0", backgroundColor: "#ffffff" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 24px" }}>
          <div style={{ textAlign: "center", marginBottom: "56px" }}>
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
              Our Expertise
            </p>
            <h2
              style={{
                fontSize: "clamp(1.75rem, 4vw, 2.75rem)",
                fontWeight: 800,
                color: "#1a1a1a",
                lineHeight: "1.15",
                fontFamily: "Inter, sans-serif",
              }}
            >
              What We Do Best
            </h2>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(340px, 1fr))",
              gap: "28px",
            }}
            className="services-category-grid"
          >
            {serviceCategories.map((cat) => (
              <div
                key={cat.title}
                className="service-category-card"
                style={{
                  borderRadius: "20px",
                  overflow: "hidden",
                  backgroundColor: "#ffffff",
                  border: "1px solid #eee",
                  transition: "all 0.35s ease",
                  boxShadow: "0 2px 12px rgba(0,0,0,0.05)",
                }}
              >
                {/* Category Image */}
                <Link href={cat.href} style={{ display: "block" }}>
                  <div
                    style={{
                      position: "relative",
                      aspectRatio: "16/9",
                      overflow: "hidden",
                    }}
                  >
                    <Image
                      src={cat.image}
                      alt={cat.title}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 400px"
                      quality={85}
                      style={{ objectFit: "cover", transition: "transform 0.5s" }}
                      className="service-cat-img"
                    />
                    {/* Gradient overlay */}
                    <div
                      style={{
                        position: "absolute",
                        inset: 0,
                        background: "linear-gradient(to top, rgba(0,0,0,0.6) 0%, transparent 50%)",
                      }}
                    />
                    <h3
                      style={{
                        position: "absolute",
                        bottom: "20px",
                        left: "24px",
                        color: "#ffffff",
                        fontSize: "1.35rem",
                        fontWeight: 700,
                        fontFamily: "Inter, sans-serif",
                        zIndex: 1,
                      }}
                    >
                      {cat.title}
                    </h3>
                  </div>
                </Link>

                {/* Description + Sub-services */}
                <div style={{ padding: "24px" }}>
                  <p
                    style={{
                      color: "#666",
                      fontSize: "0.9rem",
                      lineHeight: "1.7",
                      marginBottom: "20px",
                      fontFamily: "Inter, sans-serif",
                    }}
                  >
                    {cat.description}
                  </p>

                  <div
                    style={{
                      display: "flex",
                      flexWrap: "wrap",
                      gap: "8px",
                    }}
                  >
                    {cat.services.map((svc) => (
                      <Link
                        key={svc.slug}
                        href={`/services/${svc.slug}`}
                        className="service-pill"
                        style={{
                          display: "inline-block",
                          padding: "6px 14px",
                          borderRadius: "100px",
                          fontSize: "0.78rem",
                          fontWeight: 600,
                          color: "#0000ff",
                          backgroundColor: "#f0f0ff",
                          textDecoration: "none",
                          transition: "all 0.2s",
                          fontFamily: "Inter, sans-serif",
                        }}
                      >
                        {svc.title}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* All Services List */}
      <section style={{ padding: "80px 0", backgroundColor: "#f8f8fa" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 24px" }}>
          <div style={{ textAlign: "center", marginBottom: "56px" }}>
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
              All Services
            </p>
            <h2
              style={{
                fontSize: "clamp(1.75rem, 4vw, 2.75rem)",
                fontWeight: 800,
                color: "#1a1a1a",
                lineHeight: "1.15",
                fontFamily: "Inter, sans-serif",
              }}
            >
              Complete Range of Solutions
            </h2>
          </div>

          {serviceCategories.map((cat) => (
            <div key={cat.title} style={{ marginBottom: "48px" }}>
              <h3
                style={{
                  fontSize: "1.15rem",
                  fontWeight: 700,
                  color: "#1a1a1a",
                  marginBottom: "20px",
                  paddingBottom: "12px",
                  borderBottom: "2px solid #0000ff",
                  display: "inline-block",
                  fontFamily: "Inter, sans-serif",
                }}
              >
                {cat.title}
              </h3>
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
                  gap: "16px",
                }}
                className="services-list-grid"
              >
                {cat.services.map((svc) => (
                  <Link
                    key={svc.slug}
                    href={`/services/${svc.slug}`}
                    className="service-list-card"
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "16px",
                      padding: "20px",
                      borderRadius: "12px",
                      backgroundColor: "#ffffff",
                      textDecoration: "none",
                      border: "1px solid #eee",
                      transition: "all 0.25s",
                    }}
                  >
                    {/* Arrow icon */}
                    <div
                      style={{
                        width: "40px",
                        height: "40px",
                        borderRadius: "10px",
                        backgroundColor: "#f0f0ff",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        flexShrink: 0,
                        transition: "all 0.25s",
                      }}
                      className="service-list-icon"
                    >
                      <svg
                        style={{ width: "18px", height: "18px", color: "#0000ff" }}
                        fill="none"
                        stroke="currentColor"
                        strokeWidth={2}
                        viewBox="0 0 24 24"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                      </svg>
                    </div>
                    <span
                      style={{
                        fontSize: "0.95rem",
                        fontWeight: 600,
                        color: "#1a1a1a",
                        fontFamily: "Inter, sans-serif",
                      }}
                    >
                      {svc.title}
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Why Work With Us */}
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
              Why Work With Us
            </p>
            <h2
              style={{
                fontSize: "clamp(1.75rem, 4vw, 2.75rem)",
                fontWeight: 800,
                color: "#1a1a1a",
                lineHeight: "1.15",
                fontFamily: "Inter, sans-serif",
              }}
            >
              Built on Trust &amp; Excellence
            </h2>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
              gap: "24px",
            }}
          >
            {[
              { title: "2000+ Projects", desc: "Delivered Across India" },
              { title: "Pan-India Presence", desc: "Execution Capability Nationwide" },
              { title: "On-Time Delivery", desc: "Commitment to Deadlines" },
              { title: "Premium Quality", desc: "Highest Industry Standards" },
              { title: "Experienced Team", desc: "Skilled Professionals" },
            ].map((item) => (
              <div
                key={item.title}
                style={{
                  textAlign: "center",
                  padding: "32px 20px",
                  borderRadius: "16px",
                  backgroundColor: "#f8f8fa",
                  border: "1px solid #f0f0f0",
                }}
              >
                <div
                  style={{
                    width: "48px",
                    height: "48px",
                    borderRadius: "12px",
                    backgroundColor: "#f0f0ff",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    margin: "0 auto 16px",
                  }}
                >
                  <svg
                    style={{ width: "22px", height: "22px", color: "#0000ff" }}
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2}
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                  </svg>
                </div>
                <h4
                  style={{
                    fontSize: "1.05rem",
                    fontWeight: 700,
                    color: "#1a1a1a",
                    marginBottom: "4px",
                    fontFamily: "Inter, sans-serif",
                  }}
                >
                  {item.title}
                </h4>
                <p
                  style={{
                    color: "#888",
                    fontSize: "0.85rem",
                    fontFamily: "Inter, sans-serif",
                  }}
                >
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section style={{ padding: "80px 0", backgroundColor: "#f8f8fa" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 24px" }}>
          <div
            style={{
              display: "flex",
              alignItems: "flex-end",
              justifyContent: "space-between",
              marginBottom: "48px",
              flexWrap: "wrap",
              gap: "16px",
            }}
          >
            <div>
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
                Projects
              </p>
              <h2
                style={{
                  fontSize: "clamp(1.75rem, 4vw, 2.75rem)",
                  fontWeight: 800,
                  color: "#1a1a1a",
                  lineHeight: "1.15",
                  fontFamily: "Inter, sans-serif",
                }}
              >
                Our Recent Work
              </h2>
            </div>
            <Link
              href="/projects"
              className="blog-explore-link"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "6px",
                color: "#0000ff",
                fontWeight: 600,
                fontSize: "0.95rem",
                textDecoration: "none",
                fontFamily: "Inter, sans-serif",
              }}
            >
              Explore More
              <svg
                style={{ width: "16px", height: "16px" }}
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(340px, 1fr))",
              gap: "28px",
            }}
            className="services-projects-grid"
          >
            {featuredProjects.map((project) => (
              <Link
                key={project.href}
                href={project.href}
                className="project-card"
                style={{
                  display: "block",
                  borderRadius: "20px",
                  overflow: "hidden",
                  backgroundColor: "#ffffff",
                  textDecoration: "none",
                  transition: "all 0.35s ease",
                  boxShadow: "0 2px 12px rgba(0,0,0,0.06)",
                }}
              >
                <div style={{ position: "relative", aspectRatio: "16/10", overflow: "hidden" }}>
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 400px"
                    quality={85}
                    style={{ objectFit: "cover", transition: "transform 0.5s" }}
                    className="project-card-img"
                  />
                  <div
                    style={{
                      position: "absolute",
                      top: "16px",
                      left: "16px",
                      zIndex: 2,
                    }}
                  >
                    <span
                      style={{
                        display: "inline-block",
                        padding: "6px 16px",
                        borderRadius: "100px",
                        fontSize: "0.75rem",
                        fontWeight: 600,
                        backgroundColor: "rgba(0,0,0,0.6)",
                        backdropFilter: "blur(8px)",
                        color: "#ffffff",
                        fontFamily: "Inter, sans-serif",
                      }}
                    >
                      {project.category}
                    </span>
                  </div>
                  <div
                    className="project-card-overlay"
                    style={{
                      position: "absolute",
                      inset: 0,
                      background: "linear-gradient(to top, rgba(0,0,255,0.7) 0%, transparent 60%)",
                      opacity: 0,
                      transition: "opacity 0.35s ease",
                      display: "flex",
                      alignItems: "flex-end",
                      justifyContent: "center",
                      padding: "24px",
                    }}
                  >
                    <span
                      style={{
                        color: "#fff",
                        fontWeight: 600,
                        fontSize: "0.95rem",
                        fontFamily: "Inter, sans-serif",
                      }}
                    >
                      View Full Portfolio →
                    </span>
                  </div>
                </div>
                <div style={{ padding: "20px 24px" }}>
                  <h3
                    style={{
                      fontSize: "1.05rem",
                      fontWeight: 700,
                      color: "#1a1a1a",
                      fontFamily: "Inter, sans-serif",
                    }}
                  >
                    {project.title}
                  </h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section
        style={{
          padding: "80px 0",
          backgroundColor: "#111827",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            width: "600px",
            height: "600px",
            borderRadius: "50%",
            background: "radial-gradient(circle, rgba(0,0,255,0.06), transparent 70%)",
            pointerEvents: "none",
          }}
        />
        <div
          style={{
            position: "relative",
            maxWidth: "700px",
            margin: "0 auto",
            padding: "0 24px",
            textAlign: "center",
          }}
        >
          <h2
            style={{
              fontSize: "clamp(1.75rem, 4vw, 2.75rem)",
              fontWeight: 800,
              color: "#ffffff",
              lineHeight: "1.2",
              marginBottom: "20px",
              fontFamily: "Inter, sans-serif",
            }}
          >
            Ready to Start Your Next Project?
          </h2>
          <p
            style={{
              fontSize: "1.05rem",
              color: "rgba(255,255,255,0.75)",
              lineHeight: "1.75",
              marginBottom: "36px",
              fontFamily: "Inter, sans-serif",
            }}
          >
            Let&apos;s discuss how Impulse Branding Solution can bring your vision to
            life. Contact us today for a personalized consultation and quote.
          </p>
          <Link
            href="/contact-us"
            className="service-cta-btn"
            style={{
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              backgroundColor: "#0000ff",
              color: "#ffffff",
              padding: "16px 36px",
              borderRadius: "10px",
              fontWeight: 700,
              fontSize: "1rem",
              textDecoration: "none",
              transition: "all 0.3s",
              boxShadow: "0 8px 32px rgba(0,0,255,0.3)",
              fontFamily: "Inter, sans-serif",
            }}
          >
            Get a Free Consultation
          </Link>
        </div>
      </section>
    </main>
  );
}
