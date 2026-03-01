"use client";

import { useState } from "react";

const serviceOptions = [
  "Print Branding",
  "Glow Sign Boards",
  "LED Sign Boards",
  "Flex & Vinyl Printing",
  "Digital Printing",
  "Civil Contracting",
  "MEP Solutions",
  "Interior Fit-outs",
  "Carpentry & Furniture",
  "Other",
];

const hearAboutOptions = [
  "Google Search",
  "Social Media",
  "Referral",
  "Industry Event",
  "Other",
];

export default function ContactUsForm() {
  const [form, setForm] = useState({
    name: "",
    company: "",
    email: "",
    phone: "",
    service: "",
    hearAbout: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const inputStyle: React.CSSProperties = {
    width: "100%",
    padding: "14px 16px",
    borderRadius: "10px",
    border: "1px solid #e0e0e0",
    backgroundColor: "#ffffff",
    color: "#1a1a1a",
    fontSize: "0.95rem",
    fontFamily: "Inter, sans-serif",
    outline: "none",
    transition: "border-color 0.2s, box-shadow 0.2s",
  };

  const labelStyle: React.CSSProperties = {
    display: "block",
    fontSize: "0.8rem",
    fontWeight: 600,
    color: "#555",
    marginBottom: "6px",
    fontFamily: "Inter, sans-serif",
    textTransform: "uppercase",
    letterSpacing: "0.04em",
  };

  if (submitted) {
    return (
      <div
        style={{
          textAlign: "center",
          padding: "48px 24px",
          borderRadius: "20px",
          backgroundColor: "#f0f0ff",
          border: "1px solid #e0e0ff",
        }}
      >
        <div
          style={{
            width: "56px",
            height: "56px",
            borderRadius: "50%",
            backgroundColor: "#0000ff",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            margin: "0 auto 20px",
          }}
        >
          <svg style={{ width: "28px", height: "28px", color: "#fff" }} fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
          </svg>
        </div>
        <h3 style={{ fontSize: "1.25rem", fontWeight: 700, color: "#1a1a1a", marginBottom: "8px", fontFamily: "Inter, sans-serif" }}>Thank You!</h3>
        <p style={{ color: "#666", fontSize: "0.95rem", fontFamily: "Inter, sans-serif" }}>We&apos;ll get back to you shortly with a personalized consultation.</p>
      </div>
    );
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        setSubmitted(true);
      }}
      style={{ display: "flex", flexDirection: "column", gap: "20px" }}
    >
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }} className="contact-form-row">
        <div>
          <label style={labelStyle}>Full Name *</label>
          <input type="text" placeholder="Your Full Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} style={inputStyle} onFocus={(e) => { e.currentTarget.style.borderColor = "#0000ff"; e.currentTarget.style.boxShadow = "0 0 0 3px rgba(0,0,255,0.08)"; }} onBlur={(e) => { e.currentTarget.style.borderColor = "#e0e0e0"; e.currentTarget.style.boxShadow = "none"; }} required />
        </div>
        <div>
          <label style={labelStyle}>Company Name</label>
          <input type="text" placeholder="Company Name" value={form.company} onChange={(e) => setForm({ ...form, company: e.target.value })} style={inputStyle} onFocus={(e) => { e.currentTarget.style.borderColor = "#0000ff"; e.currentTarget.style.boxShadow = "0 0 0 3px rgba(0,0,255,0.08)"; }} onBlur={(e) => { e.currentTarget.style.borderColor = "#e0e0e0"; e.currentTarget.style.boxShadow = "none"; }} />
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }} className="contact-form-row">
        <div>
          <label style={labelStyle}>Email Address</label>
          <input type="email" placeholder="Email Address" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} style={inputStyle} onFocus={(e) => { e.currentTarget.style.borderColor = "#0000ff"; e.currentTarget.style.boxShadow = "0 0 0 3px rgba(0,0,255,0.08)"; }} onBlur={(e) => { e.currentTarget.style.borderColor = "#e0e0e0"; e.currentTarget.style.boxShadow = "none"; }} />
        </div>
        <div>
          <label style={labelStyle}>Phone Number</label>
          <input type="tel" placeholder="Phone Number" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} style={inputStyle} onFocus={(e) => { e.currentTarget.style.borderColor = "#0000ff"; e.currentTarget.style.boxShadow = "0 0 0 3px rgba(0,0,255,0.08)"; }} onBlur={(e) => { e.currentTarget.style.borderColor = "#e0e0e0"; e.currentTarget.style.boxShadow = "none"; }} />
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }} className="contact-form-row">
        <div>
          <label style={labelStyle}>Services</label>
          <select value={form.service} onChange={(e) => setForm({ ...form, service: e.target.value })} style={{ ...inputStyle, appearance: "none", backgroundImage: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%23999' stroke-width='2'%3E%3Cpath d='M6 9l6 6 6-6'/%3E%3C/svg%3E\")", backgroundRepeat: "no-repeat", backgroundPosition: "right 16px center", paddingRight: "40px" }} onFocus={(e) => { e.currentTarget.style.borderColor = "#0000ff"; e.currentTarget.style.boxShadow = "0 0 0 3px rgba(0,0,255,0.08)"; }} onBlur={(e) => { e.currentTarget.style.borderColor = "#e0e0e0"; e.currentTarget.style.boxShadow = "none"; }}>
            <option value="">Select a Service</option>
            {serviceOptions.map((s) => <option key={s} value={s}>{s}</option>)}
          </select>
        </div>
        <div>
          <label style={labelStyle}>How did you hear about us?</label>
          <select value={form.hearAbout} onChange={(e) => setForm({ ...form, hearAbout: e.target.value })} style={{ ...inputStyle, appearance: "none", backgroundImage: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%23999' stroke-width='2'%3E%3Cpath d='M6 9l6 6 6-6'/%3E%3C/svg%3E\")", backgroundRepeat: "no-repeat", backgroundPosition: "right 16px center", paddingRight: "40px" }} onFocus={(e) => { e.currentTarget.style.borderColor = "#0000ff"; e.currentTarget.style.boxShadow = "0 0 0 3px rgba(0,0,255,0.08)"; }} onBlur={(e) => { e.currentTarget.style.borderColor = "#e0e0e0"; e.currentTarget.style.boxShadow = "none"; }}>
            <option value="">Select</option>
            {hearAboutOptions.map((h) => <option key={h} value={h}>{h}</option>)}
          </select>
        </div>
      </div>

      <div>
        <label style={labelStyle}>Message *</label>
        <textarea placeholder="Your Message" value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} rows={5} style={{ ...inputStyle, resize: "vertical", minHeight: "120px" }} onFocus={(e) => { e.currentTarget.style.borderColor = "#0000ff"; e.currentTarget.style.boxShadow = "0 0 0 3px rgba(0,0,255,0.08)"; }} onBlur={(e) => { e.currentTarget.style.borderColor = "#e0e0e0"; e.currentTarget.style.boxShadow = "none"; }} required />
      </div>

      <button type="submit" style={{ width: "100%", padding: "16px", borderRadius: "10px", border: "none", backgroundColor: "#0000ff", color: "#ffffff", fontSize: "1rem", fontWeight: 700, fontFamily: "Inter, sans-serif", cursor: "pointer", transition: "all 0.3s", boxShadow: "0 8px 32px rgba(0,0,255,0.25)", marginTop: "4px" }} onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#0000cc")} onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "#0000ff")}>
        Submit Your Inquiry
      </button>
    </form>
  );
}
