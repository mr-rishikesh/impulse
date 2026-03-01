"use client";

import Image from "next/image";
import Link from "next/link";

export default function CTABanner() {
  return (
    <section style={{
      position: 'relative',
      padding: '100px 0',
      overflow: 'hidden'
    }}>
      <Image
        src="/wp-content/uploads/2025/09/contact-now-impulse-branding-solution.webp"
        alt="Contact Impulse Branding Solution"
        fill
        sizes="100vw"
        style={{ objectFit: 'cover' }}
      />
      <div style={{
        position: 'absolute',
        inset: 0,
        backgroundColor: 'rgba(0,0,0,0.65)'
      }} />
      <div style={{
        position: 'relative',
        zIndex: 10,
        maxWidth: '896px',
        margin: '0 auto',
        padding: '0 24px',
        textAlign: 'center'
      }}>
        <h2 style={{
          fontSize: 'clamp(1.875rem, 4vw, 3rem)',
          fontWeight: 800,
          color: '#ffffff',
          lineHeight: '1.2',
          marginBottom: '32px',
          fontFamily: 'Inter, sans-serif'
        }}>
          Let&apos;s Build Something<br />Great Together.
        </h2>
        <Link
          href="/contact-us"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            backgroundColor: '#0000ff',
            color: '#ffffff',
            padding: '16px 40px',
            borderRadius: '8px',
            fontWeight: 600,
            fontSize: '1.125rem',
            transition: 'all 0.3s',
            boxShadow: '0 10px 40px rgba(0,0,255,0.3)',
            fontFamily: 'Inter, sans-serif',
            textDecoration: 'none'
          }}
          onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#0000cc'}
          onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#0000ff'}
        >
          Contact Us Now
        </Link>
      </div>
    </section>
  );
}
