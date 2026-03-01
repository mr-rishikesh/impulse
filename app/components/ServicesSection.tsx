"use client";

import Image from "next/image";

const serviceCards = [
  {
    title: "Print Branding Solutions for Businesses",
    description:
      "Dynamic glow sign boards, sleek LED signage, vivid vinyl and flex prints, and high-definition wide-format digital printing.",
    icon: "/wp-content/uploads/2025/07/Group-1000006094.png",
  },
  {
    title: "Reliable Turnkey Civil Contracting",
    description:
      "From the first brick to the final handover, we build quality-driven commercial spaces delivered on time and on budget, every time.",
    icon: "/wp-content/uploads/2025/07/Group-1000006094.png",
  },
  {
    title: "Integrated MEP Solutions",
    description:
      "Comprehensive MEP design and contracting integrating mechanical, electrical, and plumbing systems for superior performance and safety.",
    icon: "/wp-content/uploads/2025/07/Group-1000006094.png",
  },
  {
    title: "Interior Fit-outs & Furniture",
    description:
      "Expert Commercial Interior Contractor offering premium carpentry, loose furniture, and turnkey interior fit-out solutions for every commercial space.",
    icon: "/wp-content/uploads/2025/07/Group-1000006094.png",
  },
];

export default function ServicesSection() {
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
          textAlign: 'center',
          marginBottom: '64px'
        }}>
          <h2 className="section-title" style={{
            fontSize: 'clamp(1.875rem, 4vw, 3rem)',
            fontWeight: 800,
            color: '#1a1a1a',
            marginBottom: '24px',
            lineHeight: '1.2',
            fontFamily: 'Inter, sans-serif'
          }}>
            Your End-to-End Partner for<br className="hidden lg:flex" /> Commercial Excellence
          </h2>
          <div style={{
            display: 'inline-flex',
            alignItems: 'baseline',
            gap: '8px',
            marginBottom: '20px'
          }}>
            <span style={{
              fontSize: '56px',
              fontWeight: 800,
              color: '#0000ff',
              fontFamily: 'Inter, sans-serif'
            }}>15+</span>
            <span style={{
              fontSize: '1.25rem',
              color: '#666666',
              fontWeight: 500,
              fontFamily: 'Inter, sans-serif'
            }}>Services</span>
          </div>
          <p style={{
            color: '#666666',
            maxWidth: '672px',
            margin: '0 auto',
            fontSize: '1.125rem',
            lineHeight: '1.75',
            fontFamily: 'Inter, sans-serif'
          }}>
            We streamline your projects by offering a comprehensive suite of services under one roof.
            Quality, timeliness, and innovation are the cornerstones of our approach.
          </p>
        </div>

        {/* Cards */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
          gap: '24px'
        }}>
          {serviceCards.map((card) => (
            <div
              key={card.title}
              style={{
                backgroundColor: '#fafafa',
                borderRadius: '16px',
                padding: '32px',
                border: '1px solid #f0f0f0',
                transition: 'all 0.3s',
                fontFamily: 'Inter, sans-serif'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-4px)';
                e.currentTarget.style.boxShadow = '0 12px 40px rgba(0,0,255,0.08)';
                e.currentTarget.style.borderColor = 'rgba(0,0,255,0.15)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = 'none';
                e.currentTarget.style.borderColor = '#f0f0f0';
              }}
            >
              <div style={{
                width: '52px',
                height: '52px',
                marginBottom: '24px',
                backgroundColor: '#eef',
                borderRadius: '12px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                <Image
                  src={card.icon}
                  alt=""
                  width={32}
                  height={32}
                  style={{
                    width: '32px',
                    height: '32px',
                    objectFit: 'contain'
                  }}
                />
              </div>
              <h3 style={{
                fontSize: '1.125rem',
                fontWeight: 700,
                color: '#1a1a1a',
                marginBottom: '12px',
                lineHeight: '1.4'
              }}>
                {card.title}
              </h3>
              <p style={{
                color: '#666666',
                fontSize: '15px',
                lineHeight: '1.75'
              }}>{card.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
