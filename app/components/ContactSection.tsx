"use client";

import { useState } from "react";

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <section style={{
      padding: '80px 0',
      backgroundColor: '#050505'
    }}>
      <div style={{
        maxWidth: '1200px',
        margin: '0 auto',
        padding: '0 24px'
      }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '56px'
        }}>
          {/* Left: Form */}
          <div>
            <div style={{ marginBottom: '40px' }}>
              <h2 style={{
                fontSize: 'clamp(1.875rem, 4vw, 2.25rem)',
                fontWeight: 800,
                color: '#ffffff',
                marginBottom: '12px',
                fontFamily: 'Inter, sans-serif'
              }}>
                Ready to Start Your Next Project?
              </h2>
              <div style={{
                display: 'flex',
                alignItems: 'baseline',
                gap: '8px',
                marginBottom: '20px'
              }}>
                <span style={{
                  fontSize: '48px',
                  fontWeight: 800,
                  color: '#ffffff',
                  fontFamily: 'Inter, sans-serif'
                }}>2000</span>
                <span style={{
                  color: '#666666',
                  fontFamily: 'Inter, sans-serif'
                }}>Since</span>
              </div>
              <p style={{
                color: '#999999',
                lineHeight: '1.75',
                fontFamily: 'Inter, sans-serif'
              }}>
                Let&apos;s discuss how Impulse Branding Solution can bring your vision to life.
                Contact us today for a personalized consultation and quote.
              </p>
            </div>

            {submitted ? (
              <div style={{
                backgroundColor: 'rgba(0,100,0,0.15)',
                border: '1px solid rgba(0,255,0,0.2)',
                borderRadius: '16px',
                padding: '40px',
                textAlign: 'center'
              }}>
                <svg style={{
                  width: '64px',
                  height: '64px',
                  color: '#4ade80',
                  margin: '0 auto 16px'
                }} fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <h3 style={{
                  fontSize: '1.25rem',
                  fontWeight: 700,
                  color: '#ffffff',
                  marginBottom: '8px',
                  fontFamily: 'Inter, sans-serif'
                }}>Thank you!</h3>
                <p style={{
                  color: '#999999',
                  fontFamily: 'Inter, sans-serif'
                }}>We&apos;ll get back to you shortly.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                <div style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                  gap: '16px'
                }}>
                  <input
                    type="text"
                    placeholder="Full Name"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    style={{
                      width: '100%',
                      padding: '14px 16px',
                      backgroundColor: '#ffffff',
                      color: '#1a1a1a',
                      borderRadius: '8px',
                      border: 'none',
                      fontSize: '15px',
                      fontFamily: 'Inter, sans-serif',
                      outline: 'none'
                    }}
                    onFocus={(e) => e.currentTarget.style.boxShadow = '0 0 0 2px #0000ff'}
                    onBlur={(e) => e.currentTarget.style.boxShadow = 'none'}
                  />
                  <input
                    type="email"
                    placeholder="Email Address"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    style={{
                      width: '100%',
                      padding: '14px 16px',
                      backgroundColor: '#ffffff',
                      color: '#1a1a1a',
                      borderRadius: '8px',
                      border: 'none',
                      fontSize: '15px',
                      fontFamily: 'Inter, sans-serif',
                      outline: 'none'
                    }}
                    onFocus={(e) => e.currentTarget.style.boxShadow = '0 0 0 2px #0000ff'}
                    onBlur={(e) => e.currentTarget.style.boxShadow = 'none'}
                  />
                </div>
                <div style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                  gap: '16px'
                }}>
                  <input
                    type="tel"
                    placeholder="Phone Number"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    style={{
                      width: '100%',
                      padding: '14px 16px',
                      backgroundColor: '#ffffff',
                      color: '#1a1a1a',
                      borderRadius: '8px',
                      border: 'none',
                      fontSize: '15px',
                      fontFamily: 'Inter, sans-serif',
                      outline: 'none'
                    }}
                    onFocus={(e) => e.currentTarget.style.boxShadow = '0 0 0 2px #0000ff'}
                    onBlur={(e) => e.currentTarget.style.boxShadow = 'none'}
                  />
                  <select
                    value={formData.service}
                    onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                    style={{
                      width: '100%',
                      padding: '14px 16px',
                      backgroundColor: '#ffffff',
                      color: '#1a1a1a',
                      borderRadius: '8px',
                      border: 'none',
                      fontSize: '15px',
                      fontFamily: 'Inter, sans-serif',
                      outline: 'none'
                    }}
                    onFocus={(e) => e.currentTarget.style.boxShadow = '0 0 0 2px #0000ff'}
                    onBlur={(e) => e.currentTarget.style.boxShadow = 'none'}
                  >
                    <option value="">Select Service</option>
                    <option value="print-branding">Print Branding</option>
                    <option value="glow-sign-boards">Glow Sign Boards</option>
                    <option value="led-sign-boards">LED Sign Boards</option>
                    <option value="civil-contracting">Civil Contracting</option>
                    <option value="mep-solutions">MEP Solutions</option>
                    <option value="interior-fitouts">Interior Fit-outs</option>
                    <option value="other">Other</option>
                  </select>
                </div>
                <textarea
                  placeholder="Your Message"
                  rows={5}
                  required
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  style={{
                    width: '100%',
                    padding: '14px 16px',
                    backgroundColor: '#ffffff',
                    color: '#1a1a1a',
                    borderRadius: '8px',
                    border: 'none',
                    resize: 'none',
                    fontSize: '15px',
                    fontFamily: 'Inter, sans-serif',
                    outline: 'none'
                  }}
                  onFocus={(e) => e.currentTarget.style.boxShadow = '0 0 0 2px #0000ff'}
                  onBlur={(e) => e.currentTarget.style.boxShadow = 'none'}
                />
                <button
                  type="submit"
                  style={{
                    width: 'auto',
                    backgroundColor: '#0000ff',
                    color: '#ffffff',
                    padding: '16px 40px',
                    borderRadius: '8px',
                    fontWeight: 600,
                    fontSize: '1.125rem',
                    transition: 'all 0.3s',
                    boxShadow: '0 10px 40px rgba(0,0,255,0.25)',
                    border: 'none',
                    cursor: 'pointer',
                    fontFamily: 'Inter, sans-serif'
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#0000cc'}
                  onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#0000ff'}
                >
                  Send Us a Message
                </button>
              </form>
            )}
          </div>

          {/* Right: Contact Info */}
          <div style={{
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center'
          }}>
            <h3 style={{
              fontSize: '1.25rem',
              fontWeight: 700,
              color: '#ffffff',
              marginBottom: '40px',
              fontFamily: 'Inter, sans-serif'
            }}>Contact Details</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '20px' }}>
                <div style={{
                  flexShrink: 0,
                  width: '48px',
                  height: '48px',
                  borderRadius: '12px',
                  backgroundColor: 'rgba(147,197,253,0.1)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}>
                  <svg style={{ width: '20px', height: '20px', color: '#93c5fd' }} fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <div>
                  <h4 style={{
                    color: '#ffffff',
                    fontWeight: 600,
                    marginBottom: '4px',
                    fontFamily: 'Inter, sans-serif'
                  }}>Email</h4>
                  <a href="mailto:info@impulsebranding.in" style={{
                    color: '#999999',
                    textDecoration: 'none',
                    transition: 'color 0.3s',
                    fontFamily: 'Inter, sans-serif'
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.color = '#ffffff'}
                  onMouseLeave={(e) => e.currentTarget.style.color = '#999999'}
                  >
                    info@impulsebranding.in
                  </a>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '20px' }}>
                <div style={{
                  flexShrink: 0,
                  width: '48px',
                  height: '48px',
                  borderRadius: '12px',
                  backgroundColor: 'rgba(147,197,253,0.1)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}>
                  <svg style={{ width: '20px', height: '20px', color: '#93c5fd' }} fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                </div>
                <div>
                  <h4 style={{
                    color: '#ffffff',
                    fontWeight: 600,
                    marginBottom: '4px',
                    fontFamily: 'Inter, sans-serif'
                  }}>Phone</h4>
                  <a href="tel:+917304276161" style={{
                    color: '#999999',
                    textDecoration: 'none',
                    transition: 'color 0.3s',
                    fontFamily: 'Inter, sans-serif'
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.color = '#ffffff'}
                  onMouseLeave={(e) => e.currentTarget.style.color = '#999999'}
                  >
                    +91-7304276161
                  </a>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '20px' }}>
                <div style={{
                  flexShrink: 0,
                  width: '48px',
                  height: '48px',
                  borderRadius: '12px',
                  backgroundColor: 'rgba(147,197,253,0.1)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}>
                  <svg style={{ width: '20px', height: '20px', color: '#93c5fd' }} fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <div>
                  <h4 style={{
                    color: '#ffffff',
                    fontWeight: 600,
                    marginBottom: '4px',
                    fontFamily: 'Inter, sans-serif'
                  }}>Office</h4>
                  <p style={{
                    color: '#999999',
                    lineHeight: '1.75',
                    fontFamily: 'Inter, sans-serif'
                  }}>
                    10, Somanigram, Opp. Amrutnagar,<br />
                    Building #20, Ajit Glass Garden Road,<br />
                    Goregaon - W, Mumbai - 400104
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
