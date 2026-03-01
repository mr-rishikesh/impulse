import Link from "next/link";
import type { Metadata } from "next";
import ContactUsForm from "./ContactUsForm";

export const metadata: Metadata = {
  title: "Contact Us | Impulse Branding Solutions",
  description:
    "Get in touch with Impulse Branding Solutions for print branding, civil contracting, MEP solutions, and interior fit-outs. Call +91-7304276161.",
  alternates: { canonical: "https://impulsebranding.in/contact-us" },
  openGraph: {
    title: "Contact Us | Impulse Branding Solutions",
    description: "Ready to start your next project? Contact Impulse Branding Solutions today for a personalized consultation.",
    url: "https://impulsebranding.in/contact-us",
    siteName: "Impulse Branding Solutions",
    locale: "en_IN",
    type: "website",
  },
};

const contactDetails = [
  {
    label: "Phone",
    value: "+91-7304276161",
    href: "tel:+917304276161",
    icon: (
      <svg style={{ width: "22px", height: "22px" }} fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
      </svg>
    ),
  },
  {
    label: "Email",
    value: "info@impulsebranding.in",
    href: "mailto:info@impulsebranding.in",
    icon: (
      <svg style={{ width: "22px", height: "22px" }} fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
      </svg>
    ),
  },
  {
    label: "Office",
    value: "10, Somanigram, Opp. Amrutnagar, Building #20, Ajit Glass Garden Road, Goregaon - W, Mumbai - 400104",
    href: null,
    icon: (
      <svg style={{ width: "22px", height: "22px" }} fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
      </svg>
    ),
  },
  {
    label: "Business Hours",
    value: "Monday – Saturday, 9:00 AM – 8:00 PM | Sunday: Off",
    href: null,
    icon: (
      <svg style={{ width: "22px", height: "22px" }} fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
];

const whyUs = [
  { title: "Prompt Response", desc: "We respond to every inquiry within 24 hours." },
  { title: "Personalized Consultation", desc: "Tailored solutions specific to your business needs." },
  { title: "No-Obligation Quotes", desc: "Get a detailed estimate at no cost or commitment." },
  { title: "Expert Advice", desc: "Guidance from industry professionals with 20+ years of experience." },
];

export default function ContactPage() {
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
        <div style={{ position: "absolute", top: "-20%", left: "50%", transform: "translateX(-50%)", width: "600px", height: "400px", borderRadius: "50%", background: "radial-gradient(circle, rgba(0,0,255,0.08), transparent 70%)", pointerEvents: "none" }} />

        <div style={{ position: "relative", maxWidth: "1200px", margin: "0 auto", padding: "0 24px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "32px", fontSize: "0.85rem", fontFamily: "Inter, sans-serif" }}>
            <Link href="/" className="blog-explore-link" style={{ color: "rgba(255,255,255,0.65)", textDecoration: "none" }}>Home</Link>
            <span style={{ color: "rgba(255,255,255,0.4)" }}>/</span>
            <span style={{ color: "#ffffff", fontWeight: 600 }}>Contact Us</span>
          </div>

          <div style={{ maxWidth: "680px" }}>
            <h1 style={{ fontSize: "clamp(2rem, 5vw, 3.25rem)", fontWeight: 800, color: "#ffffff", lineHeight: "1.15", marginBottom: "20px", letterSpacing: "-0.02em", fontFamily: "Inter, sans-serif" }}>
              Contact Us
            </h1>
            <p style={{ fontSize: "1.1rem", color: "rgba(255,255,255,0.75)", lineHeight: "1.75", fontFamily: "Inter, sans-serif" }}>
              At Impulse Branding Solution, we&apos;re passionate about turning ideas into impactful realities. Whether you need high-quality print branding, turnkey civil contracting, integrated MEP services, or bespoke interior fit-outs, our team is ready to help.
            </p>
          </div>

          {/* Stats */}
          <div style={{ display: "flex", gap: "48px", marginTop: "48px", flexWrap: "wrap" }}>
            <div>
              <span style={{ fontSize: "2.5rem", fontWeight: 800, color: "#ffffff", fontFamily: "Inter, sans-serif" }}>2000+</span>
              <div style={{ fontSize: "0.85rem", color: "rgba(255,255,255,0.7)", marginTop: "4px", fontWeight: 500, fontFamily: "Inter, sans-serif" }}>Projects Since 2000</div>
            </div>
            <div>
              <span style={{ fontSize: "2.5rem", fontWeight: 800, color: "#ffffff", fontFamily: "Inter, sans-serif" }}>24h</span>
              <div style={{ fontSize: "0.85rem", color: "rgba(255,255,255,0.7)", marginTop: "4px", fontWeight: 500, fontFamily: "Inter, sans-serif" }}>Response Time</div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Form + Details */}
      <section style={{ padding: "80px 0", backgroundColor: "#f8f8fa" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 24px" }}>
          <div style={{ display: "grid", gridTemplateColumns: "1.2fr 0.8fr", gap: "48px", alignItems: "start" }} className="contact-main-grid">
            {/* Left — Form */}
            <div style={{ backgroundColor: "#ffffff", borderRadius: "20px", padding: "40px", border: "1px solid #eee", boxShadow: "0 2px 12px rgba(0,0,0,0.04)" }}>
              <h2 style={{ fontSize: "1.5rem", fontWeight: 800, color: "#1a1a1a", marginBottom: "8px", fontFamily: "Inter, sans-serif" }}>
                Send Us a Message
              </h2>
              <p style={{ color: "#777", fontSize: "0.95rem", marginBottom: "32px", fontFamily: "Inter, sans-serif" }}>
                Request a free quote — we&apos;ll get back to you within 24 hours.
              </p>
              <ContactUsForm />
            </div>

            {/* Right — Contact Details */}
            <div>
              {/* Contact Info Cards */}
              <div style={{ display: "flex", flexDirection: "column", gap: "16px", marginBottom: "32px" }}>
                {contactDetails.map((item) => (
                  <div key={item.label} style={{ display: "flex", gap: "16px", alignItems: "flex-start", padding: "20px", borderRadius: "16px", backgroundColor: "#ffffff", border: "1px solid #eee" }}>
                    <div style={{ width: "44px", height: "44px", borderRadius: "12px", backgroundColor: "#f0f0ff", display: "flex", alignItems: "center", justifyContent: "center", color: "#0000ff", flexShrink: 0 }}>
                      {item.icon}
                    </div>
                    <div>
                      <p style={{ fontSize: "0.78rem", fontWeight: 700, color: "#999", textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: "4px", fontFamily: "Inter, sans-serif" }}>{item.label}</p>
                      {item.href ? (
                        <a href={item.href} style={{ color: "#1a1a1a", fontSize: "0.95rem", lineHeight: "1.5", fontFamily: "Inter, sans-serif", textDecoration: "none", fontWeight: 500 }} className="blog-explore-link">{item.value}</a>
                      ) : (
                        <p style={{ color: "#555", fontSize: "0.9rem", lineHeight: "1.6", fontFamily: "Inter, sans-serif" }}>{item.value}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {/* Google Map placeholder */}
              <div style={{ borderRadius: "16px", overflow: "hidden", border: "1px solid #eee", height: "220px", backgroundColor: "#e8e8f0" }}>
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3768.4!2d72.84!3d19.16!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTnCsDA5JzM2LjAiTiA3MsKwNTAnMjQuMCJF!5e0!3m2!1sen!2sin!4v1"
                  width="100%"
                  height="220"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Impulse Branding Solutions Office Location"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Work With Us */}
      <section style={{ padding: "80px 0", backgroundColor: "#ffffff" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 24px" }}>
          <div style={{ textAlign: "center", marginBottom: "48px" }}>
            <p style={{ fontSize: "0.8rem", fontWeight: 700, letterSpacing: "0.15em", textTransform: "uppercase", color: "#0000ff", marginBottom: "12px", fontFamily: "Inter, sans-serif" }}>Why Work With Us</p>
            <h2 style={{ fontSize: "clamp(1.75rem, 4vw, 2.75rem)", fontWeight: 800, color: "#1a1a1a", lineHeight: "1.15", fontFamily: "Inter, sans-serif" }}>What You Can Expect</h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: "24px" }} className="contact-why-grid">
            {whyUs.map((item) => (
              <div key={item.title} style={{ padding: "32px 24px", borderRadius: "16px", backgroundColor: "#f8f8fa", border: "1px solid #f0f0f0", textAlign: "center" }}>
                <div style={{ width: "48px", height: "48px", borderRadius: "12px", backgroundColor: "#f0f0ff", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 16px" }}>
                  <svg style={{ width: "22px", height: "22px", color: "#0000ff" }} fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                  </svg>
                </div>
                <h3 style={{ fontSize: "1.05rem", fontWeight: 700, color: "#1a1a1a", marginBottom: "8px", fontFamily: "Inter, sans-serif" }}>{item.title}</h3>
                <p style={{ color: "#666", fontSize: "0.88rem", lineHeight: "1.65", fontFamily: "Inter, sans-serif" }}>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
