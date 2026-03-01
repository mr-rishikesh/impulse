import Image from "next/image";
import Link from "next/link";
import { getPageBySlug } from "@/lib/content";
import { buildMetadata } from "@/lib/seo";
import ProjectsContactForm from "./ProjectsContactForm";

const categories = ["All", "Print Branding", "Turnkey Civil Work", "Interior Fit out & Furniture"];

const projectData = [
  {
    slug: "custom-led-banners-reliance-trends",
    title: "LED Banner Setup at Reliance Trends Ahmedabad",
    category: "Print Branding",
    image: "/wp-content/uploads/2025/09/reliance-trends-led-banner-work.webp",
  },
  {
    slug: "aocc-trivandrum-civil-mep-renovation",
    title: "AOCC Project Office in Trivandrum",
    category: "Turnkey Civil Work",
    image: "/wp-content/uploads/2025/09/Civil-MEP-Renovation-Works-AOCC-Project-Office-in-Trivandrum.webp",
  },
  {
    slug: "lucknow-airport-duty-free-fitout",
    title: "Lucknow Airport – Arrival (Duty Free)",
    category: "Interior Fit out & Furniture",
    image: "/wp-content/uploads/2025/09/Lucknow-Airport-Arrival.webp",
  },
  {
    slug: "society-tea-retail-project-design-build",
    title: "Society Tea Retail Project",
    category: "Print Branding",
    image: "/wp-content/uploads/2025/11/Society-Tea-–-Integrated-Design-Build.webp",
  },
  {
    slug: "louis-philippe-retail-store-civil-interior-and-mep-execution",
    title: "Louis Philippe Store Execution",
    category: "Print Branding",
    image: "/wp-content/uploads/2025/12/Louis-Philippe-Retail-Outlet.webp",
  },
  {
    slug: "lucknow-airport-t3-lounge-fitout-branding",
    title: "Lucknow Airport T3 Lounge – Interior Build & Branding",
    category: "Interior Fit out & Furniture",
    image: "/wp-content/uploads/2025/09/LOUNGE-Lucknow-Airport-T3-Terminal-Interior-Build-Branding.webp",
  },
];

export async function generateMetadata() {
  const page = await getPageBySlug("projects");
  if (!page) return { title: "Projects | Impulse Branding Solutions" };
  return buildMetadata({
    title: page.title,
    excerpt: page.excerpt,
    path: "projects",
    seo: page.seo,
    images: page.images,
  });
}

export default async function ProjectsPage() {
  return (
    <>
      {/* Hero Section */}
      <section
        style={{
          position: "relative",
          overflow: "hidden",
          backgroundColor: "#111827",
          paddingTop: "140px",
          paddingBottom: "80px",
        }}
      >
        {/* Background pattern */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            opacity: 0.04,
            backgroundImage:
              "radial-gradient(circle at 1px 1px, #ffffff 1px, transparent 0)",
            backgroundSize: "40px 40px",
          }}
        />

        <div
          style={{
            position: "relative",
            zIndex: 2,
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
                color: "rgba(255,255,255,0.7)",
                textDecoration: "none",
              }}
            >
              Home
            </Link>
            <span style={{ color: "rgba(255,255,255,0.4)" }}>/</span>
            <span style={{ color: "#ffffff", fontWeight: 500 }}>Projects</span>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "flex-end",
              justifyContent: "space-between",
              gap: "40px",
              flexWrap: "wrap",
            }}
          >
            <div style={{ maxWidth: "700px" }}>
              <h1
                style={{
                  fontSize: "clamp(2.5rem, 5vw, 3.75rem)",
                  fontWeight: 800,
                  color: "#ffffff",
                  lineHeight: "1.1",
                  letterSpacing: "-0.03em",
                  marginBottom: "24px",
                  fontFamily: "Inter, sans-serif",
                }}
              >
                Our Projects Speak <br />
                <span style={{ color: "#93c5fd" }}>for Themselves</span>
              </h1>
              <p
                style={{
                  fontSize: "1.1rem",
                  color: "rgba(255,255,255,0.8)",
                  lineHeight: "1.8",
                  maxWidth: "560px",
                  fontFamily: "Inter, sans-serif",
                }}
              >
                At Impulse Branding Solutions, we believe that every project is
                an opportunity to create impact, inspire trust, and tell a
                brand&apos;s story in the most compelling way.
              </p>
            </div>

            {/* Stats */}
            <div
              style={{
                display: "flex",
                gap: "48px",
                flexShrink: 0,
              }}
            >
              <div style={{ textAlign: "center" }}>
                <div
                  style={{
                    fontSize: "3.5rem",
                    fontWeight: 800,
                    color: "#ffffff",
                    lineHeight: 1,
                    fontFamily: "Inter, sans-serif",
                  }}
                >
                  300+
                </div>
                <div
                  style={{
                    fontSize: "0.85rem",
                    color: "rgba(255,255,255,0.7)",
                    marginTop: "8px",
                    fontWeight: 500,
                    fontFamily: "Inter, sans-serif",
                  }}
                >
                  Projects Delivered
                </div>
              </div>
              <div style={{ textAlign: "center" }}>
                <div
                  style={{
                    fontSize: "3.5rem",
                    fontWeight: 800,
                    color: "#ffffff",
                    lineHeight: 1,
                    fontFamily: "Inter, sans-serif",
                  }}
                >
                  25+
                </div>
                <div
                  style={{
                    fontSize: "0.85rem",
                    color: "rgba(255,255,255,0.7)",
                    marginTop: "8px",
                    fontWeight: 500,
                    fontFamily: "Inter, sans-serif",
                  }}
                >
                  Years Experience
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Grid */}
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
          {/* Category Tags (static, visual only) */}
          <div
            style={{
              display: "flex",
              gap: "12px",
              marginBottom: "48px",
              flexWrap: "wrap",
            }}
          >
            {categories.map((cat, i) => (
              <span
                key={cat}
                style={{
                  padding: "10px 24px",
                  borderRadius: "100px",
                  fontSize: "0.85rem",
                  fontWeight: 600,
                  fontFamily: "Inter, sans-serif",
                  cursor: "default",
                  transition: "all 0.2s",
                  backgroundColor: i === 0 ? "#0000ff" : "#ffffff",
                  color: i === 0 ? "#ffffff" : "#555555",
                  border: i === 0 ? "2px solid #0000ff" : "2px solid #e0e0e0",
                }}
              >
                {cat}
              </span>
            ))}
          </div>

          {/* Project Cards */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(360px, 1fr))",
              gap: "28px",
            }}
          >
            {projectData.map((project) => (
              <Link
                key={project.slug}
                href={`/projects/${project.slug}`}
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
                {/* Image */}
                <div
                  style={{
                    position: "relative",
                    aspectRatio: "16/10",
                    overflow: "hidden",
                  }}
                >
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 400px"
                    quality={85}
                    style={{
                      objectFit: "cover",
                      transition: "transform 0.5s ease",
                    }}
                    className="project-card-img"
                  />
                  {/* Category badge */}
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
                  {/* Hover overlay */}
                  <div
                    className="project-card-overlay"
                    style={{
                      position: "absolute",
                      inset: 0,
                      background:
                        "linear-gradient(to top, rgba(0,0,255,0.7) 0%, transparent 60%)",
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
                        display: "inline-flex",
                        alignItems: "center",
                        gap: "8px",
                        color: "#ffffff",
                        fontWeight: 600,
                        fontSize: "0.95rem",
                        fontFamily: "Inter, sans-serif",
                      }}
                    >
                      View Full Portfolio
                      <svg
                        style={{ width: "18px", height: "18px" }}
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
                </div>

                {/* Content */}
                <div style={{ padding: "24px 28px" }}>
                  <h3
                    style={{
                      fontSize: "1.15rem",
                      fontWeight: 700,
                      color: "#1a1a1a",
                      lineHeight: "1.4",
                      fontFamily: "Inter, sans-serif",
                      marginBottom: "8px",
                    }}
                  >
                    {project.title}
                  </h3>
                  <span
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "4px",
                      color: "#0000ff",
                      fontSize: "0.85rem",
                      fontWeight: 600,
                      fontFamily: "Inter, sans-serif",
                    }}
                  >
                    View Project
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
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section
        style={{
          padding: "80px 0",
          backgroundColor: "#ffffff",
        }}
      >
        <div
          style={{
            maxWidth: "1200px",
            margin: "0 auto",
            padding: "0 24px",
          }}
        >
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
                Testimonials
              </p>
              <h2
                style={{
                  fontSize: "clamp(1.875rem, 4vw, 2.75rem)",
                  fontWeight: 800,
                  color: "#1a1a1a",
                  lineHeight: "1.15",
                  fontFamily: "Inter, sans-serif",
                }}
              >
                What Our Clients Say
              </h2>
            </div>
            <Link
              href="/testimonials"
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
              gap: "24px",
            }}
          >
            {[
              {
                quote:
                  "Impulse Branding Solutions transformed our vision for Lucknow Airport T3 Lounge into reality, delivering world-class interiors and branding under tight timelines while upholding Adani Airports' premium passenger experience standards.",
                role: "Director, Airport Experience",
                company: "Adani Airports",
              },
              {
                quote:
                  "Impulse Branding Solutions delivered a world-class duty-free fit-out at Lucknow Airport, seamlessly managing interiors, MEP, and bespoke furniture to create a premium, sales-driven retail experience for Ospree Duty Free.",
                role: "Head of Retail Development",
                company: "Ospree Duty Free",
              },
              {
                quote:
                  "Impulse Branding Solutions' custom LED banners transformed Reliance Trends' storefronts nationwide — boosting visibility, customer engagement and promotional flexibility while lowering energy costs.",
                role: "Head of Retail Strategy & Projects",
                company: "Reliance Industries Limited",
              },
            ].map((t, i) => (
              <div
                key={i}
                style={{
                  backgroundColor: "#fafafa",
                  borderRadius: "16px",
                  padding: "32px",
                  border: "1px solid #f0f0f0",
                  display: "flex",
                  flexDirection: "column",
                  gap: "20px",
                  fontFamily: "Inter, sans-serif",
                }}
              >
                {/* Quote icon */}
                <svg
                  style={{ width: "32px", height: "32px", color: "rgba(0,0,255,0.2)", flexShrink: 0 }}
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                </svg>
                <blockquote
                  style={{
                    fontSize: "0.95rem",
                    color: "#444444",
                    lineHeight: "1.75",
                    flex: 1,
                  }}
                >
                  &ldquo;{t.quote}&rdquo;
                </blockquote>
                <div>
                  <p style={{ fontWeight: 600, color: "#1a1a1a", fontSize: "0.9rem" }}>
                    {t.role}
                  </p>
                  <p style={{ color: "#0000ff", fontSize: "0.85rem", fontWeight: 500 }}>
                    {t.company}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section
        style={{
          padding: "80px 0",
          backgroundColor: "#111827",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Accent glow */}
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
                Year of Expertise, Hundreds of Success Stories
              </p>
              <div
                style={{
                  display: "flex",
                  alignItems: "baseline",
                  gap: "8px",
                  marginBottom: "24px",
                }}
              >
                <span
                  style={{
                    fontSize: "3.5rem",
                    fontWeight: 800,
                    color: "#ffffff",
                    lineHeight: 1,
                    fontFamily: "Inter, sans-serif",
                  }}
                >
                  2000
                </span>
                <span
                  style={{
                    fontSize: "1.1rem",
                    color: "rgba(255,255,255,0.7)",
                    fontWeight: 500,
                    fontFamily: "Inter, sans-serif",
                  }}
                >
                  Since
                </span>
              </div>
              <p
                style={{
                  fontSize: "1.05rem",
                  color: "rgba(255,255,255,0.6)",
                  lineHeight: "1.8",
                  marginBottom: "40px",
                  maxWidth: "480px",
                  fontFamily: "Inter, sans-serif",
                }}
              >
                Let&apos;s discuss how Impulse Branding Solution can bring your vision
                to life. Contact us today for a personalized consultation and
                quote.
              </p>

              {/* Contact Details */}
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "24px",
                }}
              >
                <h3
                  style={{
                    color: "#ffffff",
                    fontWeight: 700,
                    fontSize: "1.1rem",
                    fontFamily: "Inter, sans-serif",
                  }}
                >
                  Contact Details
                </h3>
                {[
                  {
                    label: "Email",
                    value: "info@impulsebranding.in",
                    icon: (
                      <svg style={{ width: "20px", height: "20px" }} fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
                      </svg>
                    ),
                  },
                  {
                    label: "Phone",
                    value: "+91-7304276161",
                    icon: (
                      <svg style={{ width: "20px", height: "20px" }} fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
                      </svg>
                    ),
                  },
                  {
                    label: "Office",
                    value:
                      "10, Somanigram, Opp. Amrutnagar, Building #20, Ajit Glass Garden Road, Goregaon - W, Mumbai - 400104",
                    icon: (
                      <svg style={{ width: "20px", height: "20px" }} fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                      </svg>
                    ),
                  },
                ].map((item) => (
                  <div
                    key={item.label}
                    style={{
                      display: "flex",
                      gap: "16px",
                      alignItems: "flex-start",
                    }}
                  >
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
                      {item.icon}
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

            {/* Right — Contact Form */}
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
                Submit Your Inquiry
              </h3>
              <p
                style={{
                  color: "rgba(255,255,255,0.45)",
                  fontSize: "0.9rem",
                  marginBottom: "28px",
                  fontFamily: "Inter, sans-serif",
                }}
              >
                Looking for expert services? Get a free consultation.
              </p>
              <ProjectsContactForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
