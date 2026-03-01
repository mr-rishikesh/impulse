"use client";

import Link from "next/link";
import Image from "next/image";

const companyLinks = [
  { name: "Home Page", href: "/" },
  { name: "About Us", href: "/about-us" },
  { name: "Services", href: "/services" },
  { name: "Our Project", href: "/projects" },
  { name: "Blogs", href: "/blog" },
  { name: "Testimonials", href: "/testimonials" },
  { name: "Contact Us", href: "/contact-us" },
];

const serviceLinks = [
  { name: "Print Branding", href: "/services/print-branding" },
  { name: "MEP Design & Contracting", href: "/services/mep-design-contracting" },
  { name: "Turnkey Civil Interior Contractor", href: "/services/turnkey-civil-interior-contractor" },
];

const projectLinks = [
  {
    name: "LED Banner Setup at Reliance Trends Ahmedabad",
    href: "/projects/custom-led-banners-reliance-trends",
  },
  {
    name: "AOCC Project Office in Trivandrum",
    href: "/projects/aocc-trivandrum-civil-mep-renovation",
  },
  {
    name: "Lucknow Airport - Arrival",
    href: "/projects/lucknow-airport-duty-free-fitout",
  },
];

export default function Footer() {
  return (
    <footer style={{
      backgroundColor: '#111827',
      color: '#d1d5db'
    }}>
      <div style={{
        maxWidth: '1200px',
        margin: '0 auto',
        padding: '80px 24px'
      }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '48px'
        }}>
          {/* Logo & About */}
          <div>
            <Link href="/" style={{ display: 'inline-flex', alignItems: 'center', gap: '12px', textDecoration: 'none', marginBottom: '20px' }}>
              <Image
                src="/wp-content/uploads/2025/09/Impulse-Branding-Solution-Logo.webp"
                alt="Impulse Branding Solutions"
                width={77}
                height={93}
                style={{
                  height: '48px',
                  width: 'auto',
                }}
              />
              <span style={{
                color: '#ffffff',
                fontSize: '1.1rem',
                fontWeight: 700,
                lineHeight: '1.3',
                fontFamily: 'Inter, sans-serif',
              }}>
                Impulse<br />Branding Solutions
              </span>
            </Link>
            <p style={{
              fontSize: '0.875rem',
              lineHeight: '1.75',
              color: '#9ca3af',
              fontFamily: 'Inter, sans-serif'
            }}>
              End-to-end branding, civil contracting, MEP solutions, and interior fit-outs since 2000.
            </p>
            <div style={{
              display: 'flex',
              gap: '16px',
              marginTop: '24px'
            }}>
              <a href="#" aria-label="Facebook" style={{
                color: '#d1d5db',
                transition: 'color 0.3s'
              }}
              onMouseEnter={(e) => e.currentTarget.style.color = '#ffffff'}
              onMouseLeave={(e) => e.currentTarget.style.color = '#d1d5db'}
              >
                <svg style={{ width: '20px', height: '20px' }} fill="currentColor" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                </svg>
              </a>
              <a href="#" aria-label="Twitter" style={{
                color: '#d1d5db',
                transition: 'color 0.3s'
              }}
              onMouseEnter={(e) => e.currentTarget.style.color = '#ffffff'}
              onMouseLeave={(e) => e.currentTarget.style.color = '#d1d5db'}
              >
                <svg style={{ width: '20px', height: '20px' }} fill="currentColor" viewBox="0 0 24 24">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>
              <a href="#" aria-label="LinkedIn" style={{
                color: '#d1d5db',
                transition: 'color 0.3s'
              }}
              onMouseEnter={(e) => e.currentTarget.style.color = '#ffffff'}
              onMouseLeave={(e) => e.currentTarget.style.color = '#d1d5db'}
              >
                <svg style={{ width: '20px', height: '20px' }} fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Company */}
          <div>
            <h3 style={{
              color: '#ffffff',
              fontWeight: 600,
              fontSize: '1rem',
              marginBottom: '20px',
              fontFamily: 'Inter, sans-serif'
            }}>Company</h3>
            <ul style={{
              listStyle: 'none',
              padding: 0,
              margin: 0,
              display: 'flex',
              flexDirection: 'column',
              gap: '12px'
            }}>
              {companyLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} style={{
                    fontSize: '0.875rem',
                    color: '#d1d5db',
                    textDecoration: 'none',
                    transition: 'color 0.3s',
                    fontFamily: 'Inter, sans-serif'
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.color = '#ffffff'}
                  onMouseLeave={(e) => e.currentTarget.style.color = '#d1d5db'}
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 style={{
              color: '#ffffff',
              fontWeight: 600,
              fontSize: '1rem',
              marginBottom: '20px',
              fontFamily: 'Inter, sans-serif'
            }}>Services</h3>
            <ul style={{
              listStyle: 'none',
              padding: 0,
              margin: 0,
              display: 'flex',
              flexDirection: 'column',
              gap: '12px'
            }}>
              {serviceLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} style={{
                    fontSize: '0.875rem',
                    color: '#d1d5db',
                    textDecoration: 'none',
                    transition: 'color 0.3s',
                    fontFamily: 'Inter, sans-serif'
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.color = '#ffffff'}
                  onMouseLeave={(e) => e.currentTarget.style.color = '#d1d5db'}
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Projects */}
          <div>
            <h3 style={{
              color: '#ffffff',
              fontWeight: 600,
              fontSize: '1rem',
              marginBottom: '20px',
              fontFamily: 'Inter, sans-serif'
            }}>Projects</h3>
            <ul style={{
              listStyle: 'none',
              padding: 0,
              margin: 0,
              display: 'flex',
              flexDirection: 'column',
              gap: '12px'
            }}>
              {projectLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} style={{
                    fontSize: '0.875rem',
                    color: '#d1d5db',
                    textDecoration: 'none',
                    transition: 'color 0.3s',
                    fontFamily: 'Inter, sans-serif'
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.color = '#ffffff'}
                  onMouseLeave={(e) => e.currentTarget.style.color = '#d1d5db'}
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom */}
      <div style={{
        borderTop: '1px solid #1f2937'
      }}>
        <div style={{
          maxWidth: '1200px',
          margin: '0 auto',
          padding: '24px',
          display: 'flex',
          flexDirection: 'row',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: '16px',
          flexWrap: 'wrap'
        }}>
          <p style={{
            fontSize: '0.875rem',
            color: '#9ca3af',
            margin: 0,
            fontFamily: 'Inter, sans-serif'
          }}>
            &copy; {new Date().getFullYear()} Impulse Branding Solutions. All rights reserved.
          </p>
          <Link href="/privacy-policy" style={{
            fontSize: '0.875rem',
            color: '#9ca3af',
            textDecoration: 'none',
            transition: 'color 0.3s',
            fontFamily: 'Inter, sans-serif'
          }}
          onMouseEnter={(e) => e.currentTarget.style.color = '#ffffff'}
          onMouseLeave={(e) => e.currentTarget.style.color = '#9ca3af'}
          >
            Privacy Policy
          </Link>
        </div>
      </div>
    </footer>
  );
}
