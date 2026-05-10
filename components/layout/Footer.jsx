import Link from "next/link";
import { MapPin, Mail, Phone } from "lucide-react";

export default function Footer() {
  return (
    <footer style={{ background: "#0f172a", color: "#94a3b8", marginTop: "auto" }}>
      {/* Gradient top line */}
      <div style={{ height: "3px", background: "linear-gradient(90deg, #6366f1, #8b5cf6, #3b82f6)" }} />

      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "3.5rem 1.5rem 2rem" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "2.5rem", marginBottom: "2.5rem" }}>
          {/* About */}
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "1rem" }}>
              <span style={{ fontSize: "1.5rem" }}>🎓</span>
              <span style={{ fontSize: "1.15rem", fontWeight: 700, color: "#fff" }}>NUB</span>
            </div>
            <p style={{ fontSize: "0.875rem", lineHeight: 1.7, margin: 0 }}>
              Knowledge for Innovation and Change. Northern University Bangladesh — empowering students through excellence in teaching and research.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 style={{ color: "#fff", fontWeight: 600, fontSize: "0.85rem", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: "1rem" }}>
              Quick Links
            </h4>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.6rem" }}>
              {[
                { label: "Home", href: "/" },
                { label: "Departments", href: "/departments" },
                { label: "Courses", href: "/courses" },
                { label: "Admission", href: "/admission" },
                { label: "Contact", href: "/contact" },
              ].map((link) => (
                <Link key={link.label} href={link.href} style={{ color: "#94a3b8", textDecoration: "none", fontSize: "0.875rem", transition: "color 0.2s" }}>
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Programs */}
          <div>
            <h4 style={{ color: "#fff", fontWeight: 600, fontSize: "0.85rem", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: "1rem" }}>
              Programs
            </h4>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.6rem" }}>
              {["B.Sc. in CSE", "BBA", "LL.B.", "B.Pharm", "B.Arch", "MBA"].map((p) => (
                <span key={p} style={{ fontSize: "0.875rem" }}>{p}</span>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 style={{ color: "#fff", fontWeight: 600, fontSize: "0.85rem", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: "1rem" }}>
              Contact
            </h4>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
              <div style={{ display: "flex", alignItems: "flex-start", gap: "0.6rem" }}>
                <MapPin size={16} style={{ color: "#818cf8", marginTop: "2px", flexShrink: 0 }} />
                <span style={{ fontSize: "0.875rem" }}>Ashkona, Dakshinkhan, Dhaka-1230</span>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: "0.6rem" }}>
                <Mail size={16} style={{ color: "#818cf8", flexShrink: 0 }} />
                <span style={{ fontSize: "0.875rem" }}>info@nub.ac.bd</span>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: "0.6rem" }}>
                <Phone size={16} style={{ color: "#818cf8", flexShrink: 0 }} />
                <span style={{ fontSize: "0.875rem" }}>+880-2-9821493</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div style={{ borderTop: "1px solid rgba(255,255,255,0.08)", paddingTop: "1.5rem", textAlign: "center" }}>
          <p style={{ fontSize: "0.8rem", color: "#64748b", margin: 0 }}>
            &copy; {new Date().getFullYear()} Northern University Bangladesh. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
