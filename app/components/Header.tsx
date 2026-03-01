"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";

const serviceCategories = [
  {
    category: "Print Branding",
    items: [
      { name: "Print Branding", href: "/services/print-branding" },
      { name: "Glow Sign Boards", href: "/services/glow-sign-board" },
      { name: "LED Sign Boards", href: "/services/led-sign-boards" },
      { name: "Flex and Vinyl Printing", href: "/services/flex-and-vinyl-printing" },
      { name: "Digital Printing", href: "/services/digital-printing" },
      { name: "Corporate, Office & Factory Signage", href: "/services/corporate-office-and-factory-signage" },
      { name: "3D Signage", href: "/services/3d-signage" },
      { name: "One Way Vision Printing", href: "/services/one-way-vision-printing" },
      { name: "Stall Fabrication", href: "/services/stall-fabrication" },
    ],
  },
  {
    category: "MEP Design & Contracting",
    items: [
      { name: "MEP Design & Contracting", href: "/services/mep-design-contracting" },
      { name: "HVAC Design and Installation", href: "/services/hvac-design-and-installation" },
      { name: "Electrical Systems Design & Contracting", href: "/services/electrical-system-design-implementation" },
      { name: "Plumbing Design & Contracting", href: "/services/plumbing-design-and-contracting" },
      { name: "Fire Fighting Design and Execution", href: "/services/fire-fighting-design-and-execution" },
    ],
  },
  {
    category: "Civil & Interior",
    items: [
      { name: "Turnkey Civil Interior Contractor", href: "/services/turnkey-civil-interior-contractor" },
      { name: "Commercial Interior Contractor", href: "/services/commercial-interior-contractor" },
      { name: "Carpentry", href: "/services/carpentry" },
      { name: "Loose Furniture", href: "/services/loose-furniture" },
    ],
  },
];

const allServices = serviceCategories.flatMap((c) => c.items);

const navLinks = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about-us" },
  { name: "Services", href: "/services", hasDropdown: true },
  { name: "Projects", href: "/projects" },
  { name: "Blogs", href: "/blog" },
  { name: "Contact", href: "/contact-us" },
];

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const dropdownTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close mobile menu on route change (resize)
  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 1024) setMobileMenuOpen(false);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  const handleDropdownEnter = () => {
    if (dropdownTimeout.current) clearTimeout(dropdownTimeout.current);
    setServicesOpen(true);
  };

  const handleDropdownLeave = () => {
    dropdownTimeout.current = setTimeout(() => setServicesOpen(false), 150);
  };

  return (
    <header
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 50,
        transition: "all 0.3s ease",
        backgroundColor: scrolled ? "#ffffff" : "rgba(255,255,255,0.97)",
        boxShadow: scrolled
          ? "0 1px 20px rgba(0,0,0,0.08)"
          : "none",
        backdropFilter: scrolled ? "none" : "blur(8px)",
        borderBottom: scrolled ? "1px solid #f0f0f0" : "1px solid transparent",
      }}
    >
      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          padding: "0 24px",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            height: "72px",
          }}
        >
          {/* Logo */}
          <Link href="/" style={{ flexShrink: 0, display: "flex", alignItems: "center" }}>
            <Image
              src="/wp-content/uploads/2025/09/Impulse-Branding-Solution-Logo.webp"
              alt="Impulse Branding Solutions"
              width={77}
              height={93}
              style={{ height: "52px", width: "auto" }}
              priority
            />
          </Link>

          {/* Desktop Nav */}
          <nav
            style={{
              display: "none",
              alignItems: "center",
              gap: "32px",
            }}
            className="lg:flex!"
          >
            {navLinks.map((link) =>
              link.hasDropdown ? (
                <div
                  key={link.name}
                  style={{ position: "relative" }}
                  onMouseEnter={handleDropdownEnter}
                  onMouseLeave={handleDropdownLeave}
                >
                  <Link
                    href={link.href}
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "4px",
                      fontSize: "15px",
                      fontWeight: 500,
                      color: servicesOpen ? "#0000ff" : "#374151",
                      textDecoration: "none",
                      padding: "24px 0",
                      transition: "color 0.2s",
                      fontFamily: "Inter, sans-serif",
                    }}
                    onMouseEnter={(e) => (e.currentTarget.style.color = "#0000ff")}
                    onMouseLeave={(e) => {
                      if (!servicesOpen) e.currentTarget.style.color = "#374151";
                    }}
                  >
                    {link.name}
                    <svg
                      style={{
                        width: "14px",
                        height: "14px",
                        transition: "transform 0.2s",
                        transform: servicesOpen ? "rotate(180deg)" : "rotate(0)",
                      }}
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={2}
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M19 9l-7 7-7-7"
                      />
                    </svg>
                  </Link>

                  {/* Mega Dropdown */}
                  {servicesOpen && (
                    <div
                      style={{
                        position: "absolute",
                        top: "100%",
                        left: "50%",
                        transform: "translateX(-50%)",
                        width: "680px",
                        backgroundColor: "#ffffff",
                        borderRadius: "16px",
                        boxShadow: "0 20px 60px rgba(0,0,0,0.12), 0 0 0 1px rgba(0,0,0,0.04)",
                        padding: "24px",
                        marginTop: "0",
                        display: "grid",
                        gridTemplateColumns: "1fr 1fr 1fr",
                        gap: "8px",
                        animation: "fadeInUp 0.2s ease-out",
                      }}
                    >
                      {serviceCategories.map((cat) => (
                        <div key={cat.category}>
                          <p
                            style={{
                              fontSize: "11px",
                              fontWeight: 700,
                              textTransform: "uppercase",
                              letterSpacing: "0.08em",
                              color: "#0000ff",
                              marginBottom: "12px",
                              padding: "0 12px",
                              fontFamily: "Inter, sans-serif",
                            }}
                          >
                            {cat.category}
                          </p>
                          <div style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
                            {cat.items.map((service) => (
                              <Link
                                key={service.href}
                                href={service.href}
                                style={{
                                  display: "block",
                                  padding: "8px 12px",
                                  fontSize: "13px",
                                  color: "#4b5563",
                                  textDecoration: "none",
                                  borderRadius: "8px",
                                  transition: "all 0.15s",
                                  fontFamily: "Inter, sans-serif",
                                  lineHeight: "1.4",
                                }}
                                onMouseEnter={(e) => {
                                  e.currentTarget.style.backgroundColor = "#f0f0ff";
                                  e.currentTarget.style.color = "#0000ff";
                                }}
                                onMouseLeave={(e) => {
                                  e.currentTarget.style.backgroundColor = "transparent";
                                  e.currentTarget.style.color = "#4b5563";
                                }}
                              >
                                {service.name}
                              </Link>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <Link
                  key={link.name}
                  href={link.href}
                  style={{
                    fontSize: "15px",
                    fontWeight: 500,
                    color: "#374151",
                    textDecoration: "none",
                    padding: "24px 0",
                    transition: "color 0.2s",
                    fontFamily: "Inter, sans-serif",
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = "#0000ff")}
                  onMouseLeave={(e) => (e.currentTarget.style.color = "#374151")}
                >
                  {link.name}
                </Link>
              )
            )}
          </nav>

          {/* Desktop CTA */}
          <Link
            href="/contact-us"
            className="lg:inline-flex!"
            style={{
              display: "none",
              alignItems: "center",
              justifyContent: "center",
              backgroundColor: "#0000ff",
              color: "#ffffff",
              padding: "10px 24px",
              borderRadius: "8px",
              fontWeight: 600,
              fontSize: "14px",
              transition: "all 0.2s",
              boxShadow: "0 4px 16px rgba(0,0,255,0.25)",
              textDecoration: "none",
              fontFamily: "Inter, sans-serif",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = "#0000cc";
              e.currentTarget.style.boxShadow = "0 6px 20px rgba(0,0,255,0.35)";
              e.currentTarget.style.transform = "translateY(-1px)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = "#0000ff";
              e.currentTarget.style.boxShadow = "0 4px 16px rgba(0,0,255,0.25)";
              e.currentTarget.style.transform = "translateY(0)";
            }}
          >
            Get a Quote
          </Link>

          {/* Mobile Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden!"
            style={{
              display: "flex",
              padding: "8px",
              borderRadius: "8px",
              color: "#374151",
              backgroundColor: "transparent",
              border: "none",
              cursor: "pointer",
              transition: "background-color 0.2s",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#f3f4f6")}
            onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "transparent")}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? (
              <svg
                style={{ width: "24px", height: "24px" }}
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            ) : (
              <svg
                style={{ width: "24px", height: "24px" }}
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div
          style={{
            backgroundColor: "#ffffff",
            borderTop: "1px solid #f0f0f0",
            boxShadow: "0 20px 40px rgba(0,0,0,0.1)",
            maxHeight: "80vh",
            overflowY: "auto",
          }}
          className="lg:hidden!"
        >
          <nav style={{ padding: "16px" }}>
            {navLinks.map((link) => (
              <div key={link.name}>
                {link.hasDropdown ? (
                  <>
                    <button
                      onClick={() => setServicesOpen(!servicesOpen)}
                      style={{
                        width: "100%",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        padding: "14px 12px",
                        color: "#374151",
                        fontWeight: 500,
                        fontSize: "15px",
                        borderRadius: "10px",
                        backgroundColor: "transparent",
                        border: "none",
                        cursor: "pointer",
                        transition: "background-color 0.2s",
                        fontFamily: "Inter, sans-serif",
                      }}
                      onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#f9fafb")}
                      onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "transparent")}
                    >
                      {link.name}
                      <svg
                        style={{
                          width: "16px",
                          height: "16px",
                          transition: "transform 0.2s",
                          transform: servicesOpen ? "rotate(180deg)" : "rotate(0)",
                        }}
                        fill="none"
                        stroke="currentColor"
                        strokeWidth={2}
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M19 9l-7 7-7-7"
                        />
                      </svg>
                    </button>
                    {servicesOpen && (
                      <div
                        style={{
                          paddingLeft: "16px",
                          paddingBottom: "8px",
                          marginLeft: "16px",
                          borderLeft: "2px solid rgba(0,0,255,0.15)",
                        }}
                      >
                        {serviceCategories.map((cat) => (
                          <div key={cat.category} style={{ marginBottom: "8px" }}>
                            <p
                              style={{
                                fontSize: "11px",
                                fontWeight: 700,
                                textTransform: "uppercase",
                                letterSpacing: "0.08em",
                                color: "#0000ff",
                                padding: "8px 12px 4px",
                                fontFamily: "Inter, sans-serif",
                              }}
                            >
                              {cat.category}
                            </p>
                            {cat.items.map((service) => (
                              <Link
                                key={service.href}
                                href={service.href}
                                style={{
                                  display: "block",
                                  padding: "8px 12px",
                                  fontSize: "14px",
                                  color: "#6b7280",
                                  textDecoration: "none",
                                  borderRadius: "8px",
                                  fontFamily: "Inter, sans-serif",
                                }}
                                onClick={() => setMobileMenuOpen(false)}
                              >
                                {service.name}
                              </Link>
                            ))}
                          </div>
                        ))}
                      </div>
                    )}
                  </>
                ) : (
                  <Link
                    href={link.href}
                    style={{
                      display: "block",
                      padding: "14px 12px",
                      color: "#374151",
                      fontWeight: 500,
                      fontSize: "15px",
                      borderRadius: "10px",
                      textDecoration: "none",
                      fontFamily: "Inter, sans-serif",
                    }}
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {link.name}
                  </Link>
                )}
              </div>
            ))}
            <div style={{ paddingTop: "12px", paddingBottom: "4px" }}>
              <Link
                href="/contact-us"
                style={{
                  display: "block",
                  width: "100%",
                  textAlign: "center",
                  backgroundColor: "#0000ff",
                  color: "#ffffff",
                  padding: "14px",
                  borderRadius: "10px",
                  fontWeight: 600,
                  fontSize: "15px",
                  boxShadow: "0 4px 16px rgba(0,0,255,0.25)",
                  textDecoration: "none",
                  fontFamily: "Inter, sans-serif",
                }}
                onClick={() => setMobileMenuOpen(false)}
              >
                Get a Quote
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
