"use client";

import Image from "next/image";
import Link from "next/link";

const projects = [
  {
    title: "LED Banner Setup",
    highlight: "at Reliance Trends Ahmedabad",
    image: "/wp-content/uploads/2025/09/reliance-trends-led-banner-work.webp",
    href: "/projects/custom-led-banners-reliance-trends",
  },
  {
    title: "Civil MEP Renovation Works",
    highlight: "AOCC Project Office in Trivandrum",
    image: "/wp-content/uploads/2025/09/Civil-MEP-Renovation-Works-AOCC-Project-Office-in-Trivandrum.webp",
    href: "/projects/aocc-trivandrum-civil-mep-renovation",
  },
  {
    title: "Lucknow Airport",
    highlight: "Arrival (Duty Free)",
    image: "/wp-content/uploads/2025/09/Lucknow-Airport-Arrival.webp",
    href: "/projects/lucknow-airport-duty-free-fitout",
  },
  {
    title: "LOUNGE",
    highlight: "Lucknow Airport T3 Terminal Interior Build + Branding",
    image: "/wp-content/uploads/2025/09/LOUNGE-Lucknow-Airport-T3-Terminal-Interior-Build-Branding.webp",
    href: "/projects/lucknow-airport-t3-lounge-fitout-branding",
  },
];

export default function ProjectsSection() {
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
          flexDirection: 'row',
          alignItems: 'flex-end',
          justifyContent: 'space-between',
          marginBottom: '56px',
          gap: '24px',
          flexWrap: 'wrap'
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
            }}>Portfolio</p>
            <h2 className="section-title" style={{
              fontSize: 'clamp(1.875rem, 4vw, 3rem)',
              fontWeight: 800,
              color: '#1a1a1a',
              lineHeight: '1.2',
              fontFamily: 'Inter, sans-serif'
            }}>
              Delivering Excellence:<br className="hidden lg:flex" /> Explore Our Recent Projects
            </h2>
          </div>
          <div style={{
            display: 'flex',
            alignItems: 'baseline',
            gap: '8px',
            flexShrink: 0
          }}>
            <span style={{
              fontSize: '56px',
              fontWeight: 800,
              color: '#0000ff',
              fontFamily: 'Inter, sans-serif'
            }}>300+</span>
            <span style={{
              fontSize: '1.25rem',
              color: '#666666',
              fontWeight: 500,
              fontFamily: 'Inter, sans-serif'
            }}>Projects</span>
          </div>
        </div>

        {/* Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '20px'
        }}>
          {projects.map((project) => (
            <Link
              key={project.href}
              href={project.href}
              style={{
                position: 'relative',
                borderRadius: '16px',
                overflow: 'hidden',
                aspectRatio: '16/10',
                display: 'block',
                textDecoration: 'none'
              }}
            >
              <Image
                src={project.image}
                alt={`${project.title} ${project.highlight}`}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                style={{
                  objectFit: 'cover',
                  transition: 'transform 0.5s'
                }}
                onMouseEnter={(e) => {
                  (e.target as HTMLImageElement).style.transform = 'scale(1.05)';
                }}
                onMouseLeave={(e) => {
                  (e.target as HTMLImageElement).style.transform = 'scale(1)';
                }}
              />
              <div style={{
                position: 'absolute',
                inset: 0,
                background: 'linear-gradient(to top, rgba(0,0,0,0.75), rgba(0,0,0,0.3) 50%, transparent)'
              }} />
              <div style={{
                position: 'absolute',
                bottom: 0,
                left: 0,
                right: 0,
                padding: '24px'
              }}>
                <h3 style={{
                  fontSize: 'clamp(1.25rem, 2vw, 1.5rem)',
                  fontWeight: 700,
                  color: '#ffffff',
                  marginBottom: '12px',
                  fontFamily: 'Inter, sans-serif'
                }}>
                  <span style={{ color: '#0000ff' }}>{project.title}</span>{" "}
                  <span style={{ color: 'rgba(255,255,255,0.9)' }}>{project.highlight}</span>
                </h3>
                <span style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '4px',
                  color: '#ffffff',
                  fontSize: '0.875rem',
                  fontWeight: 500,
                  opacity: 0.8,
                  fontFamily: 'Inter, sans-serif'
                }}>
                  View Full Portfolio
                  <svg style={{ width: '16px', height: '16px' }} fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                  </svg>
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
