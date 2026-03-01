"use client";

import { useState } from "react";

export default function ProjectsContactForm() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });

  const inputStyle: React.CSSProperties = {
    width: "100%",
    padding: "14px 16px",
    borderRadius: "10px",
    border: "1px solid rgba(255,255,255,0.12)",
    backgroundColor: "rgba(255,255,255,0.05)",
    color: "#ffffff",
    fontSize: "0.95rem",
    fontFamily: "Inter, sans-serif",
    outline: "none",
    transition: "border-color 0.2s",
  };

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
      }}
      style={{ display: "flex", flexDirection: "column", gap: "16px" }}
    >
      <input
        type="text"
        placeholder="Full Name"
        value={form.name}
        onChange={(e) => setForm({ ...form, name: e.target.value })}
        style={inputStyle}
        onFocus={(e) => (e.currentTarget.style.borderColor = "rgba(0,0,255,0.5)")}
        onBlur={(e) => (e.currentTarget.style.borderColor = "rgba(255,255,255,0.12)")}
        required
      />
      <input
        type="email"
        placeholder="Email Address"
        value={form.email}
        onChange={(e) => setForm({ ...form, email: e.target.value })}
        style={inputStyle}
        onFocus={(e) => (e.currentTarget.style.borderColor = "rgba(0,0,255,0.5)")}
        onBlur={(e) => (e.currentTarget.style.borderColor = "rgba(255,255,255,0.12)")}
        required
      />
      <input
        type="tel"
        placeholder="Phone Number"
        value={form.phone}
        onChange={(e) => setForm({ ...form, phone: e.target.value })}
        style={inputStyle}
        onFocus={(e) => (e.currentTarget.style.borderColor = "rgba(0,0,255,0.5)")}
        onBlur={(e) => (e.currentTarget.style.borderColor = "rgba(255,255,255,0.12)")}
      />
      <textarea
        placeholder="Your Message"
        value={form.message}
        onChange={(e) => setForm({ ...form, message: e.target.value })}
        rows={4}
        style={{
          ...inputStyle,
          resize: "vertical",
          minHeight: "100px",
        }}
        onFocus={(e) => (e.currentTarget.style.borderColor = "rgba(0,0,255,0.5)")}
        onBlur={(e) => (e.currentTarget.style.borderColor = "rgba(255,255,255,0.12)")}
        required
      />
      <button
        type="submit"
        style={{
          width: "100%",
          padding: "16px",
          borderRadius: "10px",
          border: "none",
          backgroundColor: "#0000ff",
          color: "#ffffff",
          fontSize: "1rem",
          fontWeight: 700,
          fontFamily: "Inter, sans-serif",
          cursor: "pointer",
          transition: "all 0.3s",
          boxShadow: "0 8px 32px rgba(0,0,255,0.3)",
          marginTop: "8px",
        }}
        onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#0000cc")}
        onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "#0000ff")}
      >
        Submit Your Inquiry
      </button>
    </form>
  );
}
