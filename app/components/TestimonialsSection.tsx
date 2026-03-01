"use client";

const clientLogos = [
  { name: "Mahindra Solarize", src: "/wp-content/uploads/2025/09/mahindra-solarize.webp" },
  { name: "Adani Airports", src: "/wp-content/uploads/2025/09/adani-airports.webp" },
  { name: "Travel Food Services", src: "/wp-content/uploads/2025/09/travel-food-services.webp" },
  { name: "Sagility", src: "/wp-content/uploads/2025/09/sagility.webp" },
  { name: "Ospree Duty Free", src: "/wp-content/uploads/2025/09/ospree-duty-free.webp" },
  { name: "Godrej Capital", src: "/wp-content/uploads/2025/09/godrej-capital.webp" },
  { name: "Epson", src: "/wp-content/uploads/2025/09/epson.webp" },
  { name: "Reliance Industry Limited", src: "/wp-content/uploads/2025/09/reliance-industry-limited.webp" },
];

export default function TestimonialsSection() {
  return (
    <section style={{
      padding: '80px 0',
      backgroundColor: '#111827',
      color: '#ffffff'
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
          <h2 style={{
            fontSize: 'clamp(1.875rem, 4vw, 3rem)',
            fontWeight: 800,
            lineHeight: '1.2',
            fontFamily: 'Inter, sans-serif'
          }}>
            Trusted by Leading Businesses
          </h2>
          <div style={{
            display: 'flex',
            alignItems: 'baseline',
            gap: '8px',
            flexShrink: 0
          }}>
            <span style={{
              fontSize: '56px',
              fontWeight: 800,
              color: '#ffffff',
              fontFamily: 'Inter, sans-serif'
            }}>2000</span>
            <span style={{
              fontSize: '1.25rem',
              color: '#d1d5db',
              fontWeight: 500,
              fontFamily: 'Inter, sans-serif'
            }}>Since</span>
          </div>
        </div>

        {/* Client Logos Marquee */}
        <div style={{
          overflow: 'hidden',
          position: 'relative',
          padding: '20px 0',
        }}>
          {/* Left fade */}
          <div style={{
            position: 'absolute',
            left: 0,
            top: 0,
            bottom: 0,
            width: '80px',
            background: 'linear-gradient(to right, #111827, transparent)',
            zIndex: 10,
            pointerEvents: 'none',
          }} />
          {/* Right fade */}
          <div style={{
            position: 'absolute',
            right: 0,
            top: 0,
            bottom: 0,
            width: '80px',
            background: 'linear-gradient(to left, #111827, transparent)',
            zIndex: 10,
            pointerEvents: 'none',
          }} />

          <div className="animate-marquee" style={{
            display: 'flex',
            alignItems: 'center',
            width: 'max-content',
          }}>
            {[...clientLogos, ...clientLogos].map((logo, i) => (
              <div
                key={`${logo.name}-${i}`}
                style={{
                  flexShrink: 0,
                  padding: '0 24px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  height: '70px',
                }}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={logo.src}
                  alt={logo.name}
                  style={{
                    height: '52px',
                    width: 'auto',
                    objectFit: 'contain',
                    borderRadius: '8px',
                    opacity: 0.85,
                    transition: 'opacity 0.3s',
                  }}
                  onMouseEnter={(e) => {
                    (e.target as HTMLImageElement).style.opacity = '1';
                  }}
                  onMouseLeave={(e) => {
                    (e.target as HTMLImageElement).style.opacity = '0.85';
                  }}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
