import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us | Impulse Branding Solutions",
  description:
    "Learn about Impulse Branding Solutions — your partner in print branding, civil contracting, MEP solutions, and interior fit-outs across India since 2015.",
  alternates: { canonical: "https://impulsebranding.in/about-us" },
  openGraph: {
    title: "About Us | Impulse Branding Solutions",
    description:
      "Your partner in crafting powerful brand identities — from strategic print branding to civil works and custom furniture fit-outs.",
    url: "https://impulsebranding.in/about-us",
    siteName: "Impulse Branding Solutions",
    locale: "en_IN",
    type: "website",
  },
};

const stats = [
  { value: "8+", label: "Mission-Critical Government Initiatives" },
  { value: "11+", label: "Years of Digital Engineering Excellence" },
  { value: "50+", label: "Fortune 100 Technology Partnerships" },
  { value: "25+", label: "Enterprise AI Solutions Engineered" },
  { value: "2K+", label: "Business Ventures Transformed" },
];

const values = [
  { title: "Quality", desc: "Uncompromising commitment to the highest standards in materials, workmanship, and service." },
  { title: "Integrity", desc: "Honest, transparent relationships with every client, partner, and team member." },
  { title: "Collaboration", desc: "Working closely with clients, architects, and partners to achieve shared goals." },
  { title: "Client Focus", desc: "Placing our clients' needs and satisfaction at the forefront of everything we do." },
  { title: "Timeliness", desc: "Respecting deadlines and delivering projects efficiently." },
];

const milestones = [
  { image: "/wp-content/uploads/2025/09/branding-comapny.webp", text: "What began as a corporate branding company has evolved into a full-service provider" },
  { image: "/wp-content/uploads/2025/09/industry-experience.webp", text: "Over 10 years of industry experience" },
  { image: "/wp-content/uploads/2025/09/end-to-end-solution.webp", text: "Ability to offer true end-to-end solutions" },
  { image: "/wp-content/uploads/2025/09/projects-completed.webp", text: "20K+ Projects Completed" },
  { image: "/wp-content/uploads/2025/09/digital-print-machine.webp", text: "In-house wide-format digital print machines" },
];

const team = [
  {
    name: "Kiran Mahadik",
    role: "Founder and Director",
    bio: "With 21 years of expertise, Kiran has successfully executed over 1000 diverse projects across India, ensuring flawless brand implementation.",
    image: "/wp-content/uploads/2025/09/Kiran-Mahadik.webp",
  },
  {
    name: "Vishal Barot",
    role: "Co-Founder and Director",
    bio: "Vishal brings 20 years of experience spanning print branding, construction, furniture, and sales/marketing, consistently driving business growth.",
    image: "/wp-content/uploads/2025/09/Vishal-Barot.webp",
  },
];

const featuredProjects = [
  { title: "LED Banner Setup at Reliance Trends Ahmedabad", category: "Print Branding", image: "/wp-content/uploads/2025/09/reliance-trends-led-banner-work.webp", href: "/projects/custom-led-banners-reliance-trends" },
  { title: "AOCC Project Office in Trivandrum", category: "Turnkey Civil Work", image: "/wp-content/uploads/2025/09/Civil-MEP-Renovation-Works-AOCC-Project-Office-in-Trivandrum.webp", href: "/projects/aocc-trivandrum-civil-mep-renovation" },
  { title: "Lucknow Airport – Arrival (Duty Free)", category: "Interior Fit out & Furniture", image: "/wp-content/uploads/2025/09/Lucknow-Airport-Arrival.webp", href: "/projects/lucknow-airport-duty-free-fitout" },
];

export default function AboutPage() {
  return (
    <main>
      {/* Hero */}
      <section
        style={{
          position: "relative",
          backgroundColor: "#111827",
          padding: "140px 0 80px",
          overflow: "hidden",
        }}
      >
        <div style={{ position: "absolute", inset: 0, backgroundImage: "radial-gradient(rgba(255,255,255,0.04) 1px, transparent 1px)", backgroundSize: "24px 24px", pointerEvents: "none" }} />
        <div style={{ position: "absolute", top: "-20%", right: "10%", width: "500px", height: "400px", borderRadius: "50%", background: "radial-gradient(circle, rgba(0,0,255,0.1), transparent 70%)", pointerEvents: "none" }} />

        <div style={{ position: "relative", maxWidth: "1200px", margin: "0 auto", padding: "0 24px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "32px", fontSize: "0.85rem", fontFamily: "Inter, sans-serif" }}>
            <Link href="/" className="blog-explore-link" style={{ color: "rgba(255,255,255,0.65)", textDecoration: "none" }}>Home</Link>
            <span style={{ color: "rgba(255,255,255,0.4)" }}>/</span>
            <span style={{ color: "#ffffff", fontWeight: 600 }}>About Us</span>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "48px", alignItems: "center" }} className="about-hero-grid">
            <div>
              <h1 style={{ fontSize: "clamp(2rem, 5vw, 3.25rem)", fontWeight: 800, color: "#ffffff", lineHeight: "1.15", marginBottom: "24px", letterSpacing: "-0.02em", fontFamily: "Inter, sans-serif" }}>
                About <span style={{ color: "#93c5fd" }}>Impulse Branding</span> Solution
              </h1>
              <p style={{ fontSize: "1.05rem", color: "rgba(255,255,255,0.75)", lineHeight: "1.8", maxWidth: "540px", fontFamily: "Inter, sans-serif" }}>
                Your partner in crafting powerful brand identities. From strategic print branding to meticulous MEP drafting, solid civil works, and custom furniture fit-outs, we transform visions into cohesive, impactful realities.
              </p>
            </div>
            <div style={{ position: "relative", aspectRatio: "4/3", borderRadius: "20px", overflow: "hidden" }}>
              <Image src="/wp-content/uploads/2025/09/About-Impluse-Branding-Solution.webp" alt="About Impulse Branding Solution" fill sizes="(max-width: 768px) 100vw, 550px" quality={85} priority style={{ objectFit: "cover" }} />
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section style={{ padding: "80px 0", backgroundColor: "#ffffff" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 24px" }}>
          <div style={{ textAlign: "center", marginBottom: "56px" }}>
            <p style={{ fontSize: "0.8rem", fontWeight: 700, letterSpacing: "0.15em", textTransform: "uppercase", color: "#0000ff", marginBottom: "12px", fontFamily: "Inter, sans-serif" }}>Our Impact</p>
            <h2 style={{ fontSize: "clamp(1.75rem, 4vw, 2.75rem)", fontWeight: 800, color: "#1a1a1a", lineHeight: "1.15", marginBottom: "16px", fontFamily: "Inter, sans-serif" }}>
              Building Visions, Creating Impact
            </h2>
            <p style={{ color: "#666", fontSize: "1.05rem", lineHeight: "1.7", maxWidth: "600px", margin: "0 auto", fontFamily: "Inter, sans-serif" }}>
              More than just a service provider, we are your dedicated partner in transforming spaces and amplifying brands.
            </p>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "20px" }} className="about-stats-grid">
            {stats.map((s) => (
              <div key={s.label} style={{ textAlign: "center", padding: "32px 16px", borderRadius: "16px", backgroundColor: "#f8f8fa", border: "1px solid #f0f0f0" }}>
                <div style={{ fontSize: "2.25rem", fontWeight: 800, color: "#0000ff", fontFamily: "Inter, sans-serif", marginBottom: "8px" }}>{s.value}</div>
                <p style={{ color: "#666", fontSize: "0.85rem", lineHeight: "1.5", fontFamily: "Inter, sans-serif" }}>{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section style={{ padding: "80px 0", backgroundColor: "#f8f8fa" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 24px" }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "32px", marginBottom: "32px" }} className="about-mv-grid">
            {/* Mission */}
            <div style={{ borderRadius: "20px", overflow: "hidden", backgroundColor: "#ffffff", border: "1px solid #eee" }}>
              <div style={{ position: "relative", aspectRatio: "16/9", overflow: "hidden" }}>
                <Image src="/wp-content/uploads/2025/09/Our-Mission.webp" alt="Our Mission" fill sizes="(max-width: 768px) 100vw, 550px" quality={85} style={{ objectFit: "cover" }} />
              </div>
              <div style={{ padding: "32px" }}>
                <p style={{ fontSize: "0.8rem", fontWeight: 700, letterSpacing: "0.15em", textTransform: "uppercase", color: "#0000ff", marginBottom: "12px", fontFamily: "Inter, sans-serif" }}>Our Mission</p>
                <p style={{ color: "#555", fontSize: "0.95rem", lineHeight: "1.8", fontFamily: "Inter, sans-serif" }}>
                  To empower businesses by meticulously integrating their brand identity across print, architecture, and interior design, creating memorable and functional spaces.
                </p>
              </div>
            </div>
            {/* Vision */}
            <div style={{ borderRadius: "20px", overflow: "hidden", backgroundColor: "#ffffff", border: "1px solid #eee" }}>
              <div style={{ position: "relative", aspectRatio: "16/9", overflow: "hidden" }}>
                <Image src="/wp-content/uploads/2025/09/Our-Vision.webp" alt="Our Vision" fill sizes="(max-width: 768px) 100vw, 550px" quality={85} style={{ objectFit: "cover" }} />
              </div>
              <div style={{ padding: "32px" }}>
                <p style={{ fontSize: "0.8rem", fontWeight: 700, letterSpacing: "0.15em", textTransform: "uppercase", color: "#0000ff", marginBottom: "12px", fontFamily: "Inter, sans-serif" }}>Our Vision</p>
                <p style={{ color: "#555", fontSize: "0.95rem", lineHeight: "1.8", fontFamily: "Inter, sans-serif" }}>
                  To set the benchmark for holistic branding and spatial solutions, driving growth and recognition for our clients nationwide.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section style={{ padding: "80px 0", backgroundColor: "#ffffff" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 24px" }}>
          <div style={{ textAlign: "center", marginBottom: "48px" }}>
            <p style={{ fontSize: "0.8rem", fontWeight: 700, letterSpacing: "0.15em", textTransform: "uppercase", color: "#0000ff", marginBottom: "12px", fontFamily: "Inter, sans-serif" }}>Our Values</p>
            <h2 style={{ fontSize: "clamp(1.75rem, 4vw, 2.75rem)", fontWeight: 800, color: "#1a1a1a", lineHeight: "1.15", fontFamily: "Inter, sans-serif" }}>What Drives Us</h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "20px" }} className="about-values-grid">
            {values.map((v) => (
              <div key={v.title} style={{ padding: "28px 24px", borderRadius: "16px", backgroundColor: "#f8f8fa", border: "1px solid #f0f0f0", textAlign: "center" }}>
                <div style={{ width: "48px", height: "48px", borderRadius: "12px", backgroundColor: "#f0f0ff", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 16px" }}>
                  <svg style={{ width: "22px", height: "22px", color: "#0000ff" }} fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                  </svg>
                </div>
                <h3 style={{ fontSize: "1rem", fontWeight: 700, color: "#1a1a1a", marginBottom: "8px", fontFamily: "Inter, sans-serif" }}>{v.title}</h3>
                <p style={{ color: "#666", fontSize: "0.85rem", lineHeight: "1.65", fontFamily: "Inter, sans-serif" }}>{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Milestones / History */}
      <section style={{ padding: "80px 0", backgroundColor: "#f8f8fa" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 24px" }}>
          <div style={{ textAlign: "center", marginBottom: "56px" }}>
            <p style={{ fontSize: "0.8rem", fontWeight: 700, letterSpacing: "0.15em", textTransform: "uppercase", color: "#0000ff", marginBottom: "12px", fontFamily: "Inter, sans-serif" }}>Since 2015</p>
            <h2 style={{ fontSize: "clamp(1.75rem, 4vw, 2.75rem)", fontWeight: 800, color: "#1a1a1a", lineHeight: "1.15", fontFamily: "Inter, sans-serif" }}>Year of Expertise, Hundreds of Success Stories</h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "24px" }} className="about-milestones-grid">
            {milestones.map((m) => (
              <div key={m.text} style={{ borderRadius: "16px", overflow: "hidden", backgroundColor: "#ffffff", border: "1px solid #eee", transition: "all 0.3s" }} className="about-milestone-card">
                <div style={{ position: "relative", aspectRatio: "4/3", overflow: "hidden", backgroundColor: "#f0f0f0" }}>
                  <Image src={m.image} alt={m.text} fill sizes="(max-width: 768px) 100vw, 240px" quality={80} style={{ objectFit: "cover", transition: "transform 0.5s" }} className="about-milestone-img" />
                </div>
                <div style={{ padding: "20px" }}>
                  <p style={{ color: "#555", fontSize: "0.88rem", lineHeight: "1.6", fontFamily: "Inter, sans-serif" }}>{m.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section style={{ padding: "80px 0", backgroundColor: "#ffffff" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 24px" }}>
          <div style={{ textAlign: "center", marginBottom: "56px" }}>
            <p style={{ fontSize: "0.8rem", fontWeight: 700, letterSpacing: "0.15em", textTransform: "uppercase", color: "#0000ff", marginBottom: "12px", fontFamily: "Inter, sans-serif" }}>Our Team</p>
            <h2 style={{ fontSize: "clamp(1.75rem, 4vw, 2.75rem)", fontWeight: 800, color: "#1a1a1a", lineHeight: "1.15", marginBottom: "16px", fontFamily: "Inter, sans-serif" }}>Meet the Experts Driving Your Success</h2>
            <p style={{ color: "#666", fontSize: "1.05rem", maxWidth: "600px", margin: "0 auto", fontFamily: "Inter, sans-serif" }}>Since 2015 — Uncompromising commitment to the highest standards in materials, workmanship, and service.</p>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: "32px", maxWidth: "760px", margin: "0 auto" }} className="about-team-grid">
            {team.map((person) => (
              <div key={person.name} className="about-team-card" style={{ borderRadius: "20px", overflow: "hidden", backgroundColor: "#f8f8fa", border: "1px solid #eee", transition: "all 0.3s", textAlign: "center" }}>
                <div style={{ position: "relative", aspectRatio: "1/1", overflow: "hidden", backgroundColor: "#e8e8f0" }}>
                  <Image src={person.image} alt={person.name} fill sizes="(max-width: 768px) 100vw, 360px" quality={85} style={{ objectFit: "cover", transition: "transform 0.5s" }} className="about-team-img" />
                </div>
                <div style={{ padding: "28px 24px" }}>
                  <h3 style={{ fontSize: "1.2rem", fontWeight: 700, color: "#1a1a1a", marginBottom: "4px", fontFamily: "Inter, sans-serif" }}>{person.name}</h3>
                  <p style={{ fontSize: "0.85rem", fontWeight: 600, color: "#0000ff", marginBottom: "12px", fontFamily: "Inter, sans-serif" }}>{person.role}</p>
                  <p style={{ color: "#666", fontSize: "0.9rem", lineHeight: "1.7", fontFamily: "Inter, sans-serif" }}>{person.bio}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section style={{ padding: "80px 0", backgroundColor: "#f8f8fa" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 24px" }}>
          <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", marginBottom: "48px", flexWrap: "wrap", gap: "16px" }}>
            <div>
              <p style={{ fontSize: "0.8rem", fontWeight: 700, letterSpacing: "0.15em", textTransform: "uppercase", color: "#0000ff", marginBottom: "12px", fontFamily: "Inter, sans-serif" }}>Projects</p>
              <h2 style={{ fontSize: "clamp(1.75rem, 4vw, 2.75rem)", fontWeight: 800, color: "#1a1a1a", lineHeight: "1.15", fontFamily: "Inter, sans-serif" }}>Our Recent Work</h2>
            </div>
            <Link href="/projects" className="blog-explore-link" style={{ display: "inline-flex", alignItems: "center", gap: "6px", color: "#0000ff", fontWeight: 600, fontSize: "0.95rem", textDecoration: "none", fontFamily: "Inter, sans-serif" }}>
              Explore More
              <svg style={{ width: "16px", height: "16px" }} fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" /></svg>
            </Link>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(340px, 1fr))", gap: "28px" }} className="about-projects-grid">
            {featuredProjects.map((p) => (
              <Link key={p.href} href={p.href} className="project-card" style={{ display: "block", borderRadius: "20px", overflow: "hidden", backgroundColor: "#ffffff", textDecoration: "none", transition: "all 0.35s ease", boxShadow: "0 2px 12px rgba(0,0,0,0.06)" }}>
                <div style={{ position: "relative", aspectRatio: "16/10", overflow: "hidden" }}>
                  <Image src={p.image} alt={p.title} fill sizes="(max-width: 768px) 100vw, 400px" quality={85} style={{ objectFit: "cover", transition: "transform 0.5s" }} className="project-card-img" />
                  <div style={{ position: "absolute", top: "16px", left: "16px", zIndex: 2 }}>
                    <span style={{ display: "inline-block", padding: "6px 16px", borderRadius: "100px", fontSize: "0.75rem", fontWeight: 600, backgroundColor: "rgba(0,0,0,0.6)", backdropFilter: "blur(8px)", color: "#ffffff", fontFamily: "Inter, sans-serif" }}>{p.category}</span>
                  </div>
                  <div className="project-card-overlay" style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(0,0,255,0.7) 0%, transparent 60%)", opacity: 0, transition: "opacity 0.35s ease", display: "flex", alignItems: "flex-end", justifyContent: "center", padding: "24px" }}>
                    <span style={{ color: "#fff", fontWeight: 600, fontSize: "0.95rem", fontFamily: "Inter, sans-serif" }}>View Full Portfolio →</span>
                  </div>
                </div>
                <div style={{ padding: "20px 24px" }}>
                  <h3 style={{ fontSize: "1.05rem", fontWeight: 700, color: "#1a1a1a", fontFamily: "Inter, sans-serif" }}>{p.title}</h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ position: "relative", overflow: "hidden" }}>
        <div style={{ position: "relative", height: "400px" }}>
          <Image src="/wp-content/uploads/2025/09/contact-now-impulse-branding-solution.webp" alt="Contact Impulse Branding Solutions" fill quality={85} style={{ objectFit: "cover" }} />
          <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to right, rgba(0,0,0,0.75) 0%, rgba(0,0,0,0.4) 100%)" }} />
          <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center" }}>
            <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 24px", width: "100%" }}>
              <h2 style={{ fontSize: "clamp(1.75rem, 4vw, 2.75rem)", fontWeight: 800, color: "#ffffff", lineHeight: "1.2", marginBottom: "24px", maxWidth: "560px", fontFamily: "Inter, sans-serif" }}>
                Let&apos;s Build Something Great Together.
              </h2>
              <Link href="/contact-us" className="service-cta-btn" style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", backgroundColor: "#0000ff", color: "#ffffff", padding: "16px 32px", borderRadius: "10px", fontWeight: 700, fontSize: "1rem", textDecoration: "none", transition: "all 0.3s", boxShadow: "0 8px 32px rgba(0,0,255,0.35)", fontFamily: "Inter, sans-serif" }}>
                Contact Us Now
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
