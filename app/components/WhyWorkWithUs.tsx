"use client";

import Image from "next/image";

const trustCards = [
  {
    title: "Integrated Solutions",
    description: "Seamless project management from design to delivery across all our services.",
    image: "/wp-content/uploads/2025/09/Integrated-Solutions.webp",
  },
  {
    title: "Timely Delivery",
    description: "We respect your deadlines and ensure on-time project completion.",
    image: "/wp-content/uploads/2025/09/Timely-Delivery.webp",
  },
  {
    title: "Human-Centric Approach",
    description: "We respect your deadlines and ensure on-time project completion.",
    image: "/wp-content/uploads/2025/09/Human-Centric-Approach.webp",
  },
  {
    title: "Uncompromising Quality",
    description: "We use premium materials and adhere to the highest industry standards.",
    image: "/wp-content/uploads/2025/09/Uncompromising-Quality.webp",
  },
  {
    title: "Experienced Team",
    description: "Skilled professionals dedicated to bringing your vision to life.",
    image: "/wp-content/uploads/2025/09/Experienced-Team.webp",
  },
  {
    title: "Pan-India Reach",
    description: "Skilled professionals dedicated to bringing your vision to life.",
    image: "/wp-content/uploads/2025/09/Pan-India-Reach.webp",
  },
];

export default function WhyWorkWithUs() {
  return (
    <section style={{
      padding: '80px 0',
      backgroundColor: '#f9f9f9'
    }}>
      <div style={{
        maxWidth: '1200px',
        margin: '0 auto',
        padding: '0 24px'
      }}>
        <div style={{
          textAlign: 'center',
          marginBottom: '64px'
        }}>
          <p className="section-label" style={{
            color: '#0000ff',
            fontWeight: 600,
            fontSize: '0.875rem',
            textTransform: 'uppercase',
            letterSpacing: '0.1em',
            marginBottom: '12px',
            fontFamily: 'Inter, sans-serif'
          }}>Trust &amp; Credibility</p>
          <h2 className="section-title" style={{
            fontSize: 'clamp(1.875rem, 4vw, 3rem)',
            fontWeight: 800,
            color: '#1a1a1a',
            marginBottom: '20px',
            lineHeight: '1.2',
            fontFamily: 'Inter, sans-serif'
          }}>
            Why Work With Us
          </h2>
          <p style={{
            color: '#666666',
            maxWidth: '672px',
            margin: '0 auto',
            fontSize: '1.125rem',
            lineHeight: '1.75',
            fontFamily: 'Inter, sans-serif'
          }}>
            Impulse Branding unifies your brand creating impactful, cohesive experiences across all spaces.
          </p>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '24px'
        }}>
          {trustCards.map((card) => (
            <div
              key={card.title}
              style={{
                backgroundColor: '#ffffff',
                borderRadius: '16px',
                overflow: 'hidden',
                border: '1px solid #eeeeee',
                transition: 'all 0.3s',
                fontFamily: 'Inter, sans-serif'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.boxShadow = '0 8px 30px rgba(0,0,0,0.08)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.boxShadow = 'none';
              }}
            >
              {/* Image container — fixed height, image shown in full with contain */}
              <div style={{
                position: 'relative',
                height: '160px',          /* reduced from 200px */
                backgroundColor: '#f4f4f4', /* neutral bg so contain looks clean */
                overflow: 'hidden',
                padding: '12px',           /* gives breathing room around the image */
              }}>
                <Image
                  src={card.image}
                  alt={card.title}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  style={{
                    objectFit: 'contain',   /* show full image without cropping */
                    objectPosition: 'center',
                    padding: '12px',        /* keeps image from touching edges */
                    transition: 'transform 0.5s',
                  }}
                />
              </div>

              <div style={{ padding: '24px' }}>
                <h3 style={{
                  fontSize: '1.125rem',
                  fontWeight: 700,
                  color: '#1a1a1a',
                  marginBottom: '8px'
                }}>{card.title}</h3>
                <p style={{
                  color: '#666666',
                  fontSize: '15px',
                  lineHeight: '1.75'
                }}>{card.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}