const faqs = [
  {
    question: "What services does Impulse Branding Solutions provide in India?",
    answer:
      "Impulse Branding Solutions offers end-to-end services including print branding (LED signboards, glow signs, vinyl & flex printing), turnkey civil contracting, mechanical-electrical-plumbing (MEP) solutions, and bespoke interior fit-outs for offices, retail, hospitality, and healthcare projects.",
  },
  {
    question: "Do you provide print branding solutions like LED and glow sign boards?",
    answer:
      "Yes, we specialize in high-impact print branding including LED sign boards, glow signs, flex boards, and wide-format digital printing. We serve businesses across India.",
  },
  {
    question: "Can Impulse Branding Solutions handle turnkey civil contracting projects?",
    answer:
      "Absolutely. Our civil contracting services cover everything from foundation to finish, ensuring timely delivery and adherence to budget while maintaining the highest quality standards.",
  },
  {
    question: "Do you provide interior fit-out and furniture solutions for corporate offices in India?",
    answer:
      "Yes, we design and execute custom interior fit-outs and modular furniture solutions for corporate offices, retail outlets, restaurants, hospitality, and healthcare facilities across India.",
  },
  {
    question: "What kind of MEP (Mechanical, Electrical, and Plumbing) services do you offer?",
    answer:
      "We provide comprehensive MEP solutions including design, contracting, coordination, and implementation, ensuring efficient and safe building performance.",
  },
  {
    question: "Does Impulse Branding Solutions have experience working on large projects like airports and corporate offices?",
    answer:
      "Yes, we have successfully delivered major projects such as Lucknow Airport (Arrival Duty Free & T3 Lounge), AOCC Project Office in Trivandrum, and Hindustan Unilever\u0027s corporate office in Gurgaon.",
  },
  {
    question: "Do you only operate in Mumbai, or do you take projects across India?",
    answer:
      "While our head office is in Goregaon, Mumbai, we deliver projects Pan-India. We\u0027ve worked with clients in cities like Ahmedabad, Trivandrum, Lucknow, and Gurgaon.",
  },
  {
    question: "How long has Impulse Branding Solutions been in business?",
    answer:
      "We have been delivering impactful branding and contracting solutions since 2000, with 20,000+ projects successfully completed for leading brands across India.",
  },
  {
    question: "What makes Impulse Branding Solutions different from other branding and contracting companies in India?",
    answer:
      "Our integrated solutions, on-time delivery, uncompromising quality, pan-India presence, and experienced team set us apart. We manage everything under one roof\u2014print branding, civil work, MEP, and interiors.",
  },
  {
    question: "How can I contact Impulse Branding Solutions for a project consultation?",
    answer:
      "You can reach us via email at info@impulsebranding.in, call us at +91-7304276161, or visit our office at Goregaon West, Mumbai. We also offer personalized consultations and quotes based on your project needs.",
  },
];

export default function FAQSection() {
  return (
    <section style={{
      padding: '80px 0',
      backgroundColor: '#f9f9f9'
    }}>
      <div style={{
        maxWidth: '720px',
        margin: '0 auto',
        padding: '0 24px'
      }}>
        <div style={{
          textAlign: 'center',
          marginBottom: '56px'
        }}>
          <p className="section-label" style={{
            color: '#0000ff',
            fontWeight: 600,
            fontSize: '0.875rem',
            textTransform: 'uppercase',
            letterSpacing: '0.1em',
            marginBottom: '12px',
            fontFamily: 'Inter, sans-serif'
          }}>Got Questions?</p>
          <h2 className="section-title" style={{
            fontSize: 'clamp(1.875rem, 4vw, 3rem)',
            fontWeight: 800,
            color: '#1a1a1a',
            fontFamily: 'Inter, sans-serif'
          }}>
            FAQs
          </h2>
        </div>

        <div style={{
          backgroundColor: '#ffffff',
          borderRadius: '16px',
          boxShadow: '0 1px 3px rgba(0,0,0,0.05)',
          border: '1px solid #eeeeee',
          padding: '40px'
        }}>
          {faqs.map((faq, i) => (
            <div key={i} className="faq-item">
              <details>
                <summary>{faq.question}</summary>
                <div>
                  <p>{faq.answer}</p>
                </div>
              </details>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
