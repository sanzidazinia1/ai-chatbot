import Head from "next/head";
import { useState } from "react";
import { MapPin, Mail, Phone, Clock, Send, Building2 } from "lucide-react";

const contactInfo = [
  { icon: <MapPin size={20} />, label: "Address", value: "Ashkona, Dakshinkhan, Dhaka-1230, Bangladesh" },
  { icon: <Mail size={20} />, label: "Email", value: "info@nub.ac.bd" },
  { icon: <Phone size={20} />, label: "Phone", value: "+880-2-9821493" },
  { icon: <Clock size={20} />, label: "Office Hours", value: "Sunday – Thursday, 9:00 AM – 5:00 PM" },
];

const offices = [
  { name: "Admissions Office", ext: "Ext. 101" },
  { name: "Registrar's Office", ext: "Ext. 102" },
  { name: "Financial Aid", ext: "Ext. 103" },
  { name: "Student Affairs", ext: "Ext. 104" },
];

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
    setForm({ name: "", email: "", subject: "", message: "" });
    setTimeout(() => setSent(false), 4000);
  };

  const inputStyle = {
    width: "100%",
    padding: "0.7rem 1rem",
    border: "1px solid #e2e8f0",
    borderRadius: "12px",
    fontSize: "0.9rem",
    boxSizing: "border-box",
    transition: "border-color 0.2s, box-shadow 0.2s",
    outline: "none",
  };

  return (
    <>
      <Head>
        <title>Contact – Northern University Bangladesh</title>
        <meta name="description" content="Get in touch with Northern University Bangladesh." />
      </Head>

      <section className="hero-gradient" style={{ position: "relative", overflow: "hidden", padding: "5rem 1.5rem", textAlign: "center", color: "#fff" }}>
        <div style={{ position: "absolute", top: "2rem", left: "5%", width: "300px", height: "300px", background: "rgba(59,130,246,0.1)", borderRadius: "50%", filter: "blur(80px)" }} />
        <div style={{ position: "relative" }}>
          <h1 style={{ fontSize: "clamp(2rem, 4vw, 3rem)", fontWeight: 800, marginBottom: "0.5rem" }}>Contact Us</h1>
          <p style={{ color: "#cbd5e1", fontSize: "1.1rem", maxWidth: "500px", margin: "0 auto" }}>
            Have questions? We'd love to hear from you. Reach out to us anytime.
          </p>
        </div>
      </section>

      <section style={{ padding: "4rem 1.5rem" }}>
        <div className="contact-grid" style={{ maxWidth: "1100px", margin: "0 auto", display: "grid", gap: "3rem", alignItems: "start" }}>
          {/* Contact Info */}
          <div>
            <h2 style={{ fontSize: "1.5rem", fontWeight: 700, color: "#0f172a", marginBottom: "1.75rem" }}>Get in Touch</h2>

            <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem", marginBottom: "2.5rem" }}>
              {contactInfo.map((item) => (
                <div key={item.label} style={{ display: "flex", alignItems: "flex-start", gap: "0.85rem" }}>
                  <div style={{
                    width: "42px",
                    height: "42px",
                    borderRadius: "12px",
                    background: "#eef2ff",
                    color: "#6366f1",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                  }}>
                    {item.icon}
                  </div>
                  <div>
                    <div style={{ fontSize: "0.75rem", fontWeight: 600, color: "#6366f1", textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: "0.15rem" }}>
                      {item.label}
                    </div>
                    <div style={{ fontSize: "0.9rem", color: "#475569", lineHeight: 1.5 }}>{item.value}</div>
                  </div>
                </div>
              ))}
            </div>

            <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "1rem" }}>
              <Building2 size={18} style={{ color: "#6366f1" }} />
              <h3 style={{ fontSize: "1.1rem", fontWeight: 600, color: "#0f172a", margin: 0 }}>Key Offices</h3>
            </div>
            <div style={{
              background: "#fff",
              borderRadius: "14px",
              border: "1px solid #f1f5f9",
              overflow: "hidden",
              boxShadow: "0 1px 3px rgba(0,0,0,0.04)",
            }}>
              {offices.map((office, i) => (
                <div key={office.name} style={{
                  display: "flex",
                  justifyContent: "space-between",
                  padding: "0.85rem 1.25rem",
                  fontSize: "0.875rem",
                  borderBottom: i !== offices.length - 1 ? "1px solid #f8fafc" : "none",
                }}>
                  <span style={{ color: "#475569" }}>{office.name}</span>
                  <span style={{ color: "#6366f1", fontWeight: 500 }}>{office.ext}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Contact Form */}
          <div style={{
            background: "#fff",
            borderRadius: "20px",
            padding: "2.25rem",
            border: "1px solid #f1f5f9",
            boxShadow: "0 8px 30px rgba(0,0,0,0.06)",
          }}>
            <h2 style={{ fontSize: "1.5rem", fontWeight: 700, color: "#0f172a", marginBottom: "1.5rem" }}>Send a Message</h2>

            {sent && (
              <div style={{
                background: "#ecfdf5",
                color: "#065f46",
                padding: "0.85rem 1.25rem",
                borderRadius: "12px",
                marginBottom: "1.25rem",
                fontSize: "0.875rem",
                fontWeight: 500,
                border: "1px solid #a7f3d0",
              }}>
                Message sent successfully! We'll get back to you soon.
              </div>
            )}

            <form onSubmit={handleSubmit}>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem", marginBottom: "1rem" }}>
                <div>
                  <label style={{ display: "block", fontSize: "0.85rem", fontWeight: 600, color: "#374151", marginBottom: "0.4rem" }}>Name</label>
                  <input
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="input-modern"
                    style={inputStyle}
                    placeholder="Your full name"
                    required
                  />
                </div>
                <div>
                  <label style={{ display: "block", fontSize: "0.85rem", fontWeight: 600, color: "#374151", marginBottom: "0.4rem" }}>Email</label>
                  <input
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="input-modern"
                    style={inputStyle}
                    placeholder="you@example.com"
                    required
                  />
                </div>
              </div>

              <div style={{ marginBottom: "1rem" }}>
                <label style={{ display: "block", fontSize: "0.85rem", fontWeight: 600, color: "#374151", marginBottom: "0.4rem" }}>Subject</label>
                <input
                  type="text"
                  value={form.subject}
                  onChange={(e) => setForm({ ...form, subject: e.target.value })}
                  className="input-modern"
                  style={inputStyle}
                  placeholder="What's this about?"
                  required
                />
              </div>

              <div style={{ marginBottom: "1.5rem" }}>
                <label style={{ display: "block", fontSize: "0.85rem", fontWeight: 600, color: "#374151", marginBottom: "0.4rem" }}>Message</label>
                <textarea
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className="input-modern"
                  style={{ ...inputStyle, minHeight: "140px", resize: "vertical" }}
                  placeholder="Your message..."
                  required
                />
              </div>

              <button type="submit" className="btn-gradient" style={{
                width: "100%",
                padding: "0.85rem",
                borderRadius: "12px",
                color: "#fff",
                fontWeight: 600,
                border: "none",
                cursor: "pointer",
                fontSize: "0.95rem",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "0.5rem",
              }}>
                <Send size={16} />
                Send Message
              </button>
            </form>
          </div>
        </div>

        <style jsx>{`
          .contact-grid {
            grid-template-columns: 2fr 3fr;
          }
          @media (max-width: 768px) {
            .contact-grid {
              grid-template-columns: 1fr !important;
            }
          }
        `}</style>
      </section>
    </>
  );
}
