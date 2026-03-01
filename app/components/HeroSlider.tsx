"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import Image from "next/image";

const slides = [
  {
    heading: "Your Partner for Powerful Brand Experiences",
    description:
      "Enhance your brand identity with stunning LED and Glow Sign Boards, vinyl prints, and vibrant digital graphics. From signage to 3D designs and stall fabrication, we ensure your business makes a bold and professional impression.",
    image: "/wp-content/uploads/2025/09/Your-Partner-for-Powerful-Brand-Experiences.webp",
    alt: "Your Partner for Powerful Brand Experiences",
  },
  {
    heading: "Turnkey Civil Contracting",
    description:
      "We specialize in end-to-end commercial construction from structural work to interior finishing. Our commitment to quality, safety, and timely delivery ensures outstanding results every time.",
    image: "/wp-content/uploads/2025/09/Civil-Contracting.webp",
    alt: "Civil Contracting",
  },
  {
    heading: "MEP Design & Contracting",
    description:
      "Our MEP solutions cover everything from initial planning to final commissioning. We specialize in HVAC engineering, electrical system design, plumbing networks, and fire safety systems installation.",
    image: "/wp-content/uploads/2025/09/Mechanical-Electrical-and-Plumbing.webp",
    alt: "Mechanical, Electrical, and Plumbing",
  },
  {
    heading: "Commercial Interior Fit-Outs & Furniture",
    description:
      "From layout planning to execution, we create inspiring and efficient commercial interiors. We specialize in office, retail and healthcare interiors, with expert carpentry work and curated loose furniture solutions.",
    image: "/wp-content/uploads/2025/09/Interior-Fit-outs-Furniture.webp",
    alt: "Interior Fit-outs Furniture",
  },
];

export default function HeroSlider() {
  const [current, setCurrent] = useState(0);

  const next = useCallback(() => {
    setCurrent((prev) => (prev + 1) % slides.length);
  }, []);

  useEffect(() => {
    const timer = setInterval(next, 5000);
    return () => clearInterval(timer);
  }, [next]);

  return (
    <section
      style={{
        position: "relative",
        width: "100%",
        height: "100vh",
        minHeight: "600px",
        maxHeight: "1000px",
        overflow: "hidden",
        // marginTop: "-72px",
        display: "flex",
        flexDirection: "row",
        backgroundColor: "#0a0a1a",
      }}
    >
      {/* LEFT SIDE — Text Content */}
      <div
        style={{
          position: "relative",
          zIndex: 10,
          width: "45%",
          minWidth: "320px",
          display: "flex",
          alignItems: "center",
          padding: "80px 48px 80px 64px",
          background: "linear-gradient(135deg, #0a0a1a 60%, rgba(10,10,40,0.95) 100%)",
          flexShrink: 0,
        }}
      >
        {/* Subtle blue accent stripe */}
        <div
          style={{
            position: "absolute",
            left: 0,
            top: "15%",
            bottom: "15%",
            width: "4px",
            borderRadius: "0 4px 4px 0",
            backgroundColor: "#0000ff",
          }}
        />

        <div style={{ maxWidth: "520px", width: "100%" }} key={current}>
          <div className="animate-fade-in-up">
            {/* Slide counter */}
            <div
              style={{
                fontSize: "0.75rem",
                fontWeight: 700,
                letterSpacing: "0.2em",
                color: "rgba(100,120,255,0.8)",
                marginBottom: "20px",
                fontFamily: "Inter, sans-serif",
                textTransform: "uppercase",
              }}
            >
              {String(current + 1).padStart(2, "0")} / {String(slides.length).padStart(2, "0")}
            </div>

            <h1
              style={{
                fontSize: "clamp(1.8rem, 3.5vw, 3rem)",
                fontWeight: 800,
                color: "#ffffff",
                lineHeight: "1.2",
                marginBottom: "24px",
                letterSpacing: "-0.02em",
                fontFamily: "Inter, sans-serif",
              }}
            >
              {slides[current].heading}
            </h1>

            <p
              style={{
                fontSize: "1rem",
                color: "rgba(255,255,255,0.7)",
                marginBottom: "40px",
                lineHeight: "1.8",
                fontFamily: "Inter, sans-serif",
              }}
            >
              {slides[current].description}
            </p>

            <div
              style={{
                display: "flex",
                flexDirection: "row",
                gap: "16px",
                flexWrap: "wrap",
              }}
            >
              <Link
                href="/contact-us"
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
                  transition: "all 0.3s",
                  boxShadow: "0 8px 32px rgba(0,0,255,0.35)",
                  fontFamily: "Inter, sans-serif",
                  textDecoration: "none",
                }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.backgroundColor = "#0000cc")
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.backgroundColor = "#0000ff")
                }
              >
                Get a Free Consultation
              </Link>
              <Link
                href="/projects"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  border: "2px solid rgba(255,255,255,0.3)",
                  backgroundColor: "transparent",
                  color: "#ffffff",
                  padding: "12px 28px",
                  borderRadius: "8px",
                  fontWeight: 600,
                  fontSize: "0.95rem",
                  transition: "all 0.3s",
                  fontFamily: "Inter, sans-serif",
                  textDecoration: "none",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = "#ffffff";
                  e.currentTarget.style.color = "#0a0a1a";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = "transparent";
                  e.currentTarget.style.color = "#ffffff";
                }}
              >
                Explore Our Work
              </Link>
            </div>

            {/* Slide indicators */}
            <div
              style={{
                display: "flex",
                gap: "10px",
                marginTop: "48px",
              }}
            >
              {slides.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  style={{
                    height: "6px",
                    borderRadius: "9999px",
                    transition: "all 0.4s",
                    backgroundColor:
                      i === current ? "#0000ff" : "rgba(255,255,255,0.25)",
                    width: i === current ? "36px" : "6px",
                    border: "none",
                    cursor: "pointer",
                    padding: 0,
                  }}
                  aria-label={`Go to slide ${i + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* RIGHT SIDE — Full Image with no zoom */}
      <div
        style={{
          position: "relative",
          flex: 1,
          overflow: "hidden",
          backgroundColor: "#0a0a1a", /* dark bg fills gaps around the image */
          paddingTop: "72px",         /* offset navbar height so image isn't cut at top */
        }}
      >
        {slides.map((s, i) => (
          <div
            key={i}
            style={{
              position: "absolute",
              inset: 0,
              transition: "opacity 1s ease-in-out",
              opacity: i === current ? 1 : 0,
            }}
          >
            <Image
              src={s.image}
              alt={s.alt}
              fill
              priority={i === 0}
              sizes="55vw"
              quality={90}
              style={{
                objectFit: "contain",     /* no zoom — shows full image */
                objectPosition: "center",
                padding: "32px",          /* breathing room so image doesn't touch edges */
                transform: "scale(1)", /* zoom out so full image is clearly visible */
                transformOrigin: "center center",
              }}
            />
          </div>
        ))}

        {/* Subtle left-edge fade to blend with dark left panel */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "linear-gradient(to right, rgba(10,10,26,0.6) 0%, transparent 20%)",
            zIndex: 1,
            pointerEvents: "none",
          }}
        />
      </div>
    </section>
  );
}