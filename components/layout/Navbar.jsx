import Link from "next/link";
import { useRouter } from "next/router";
import { useState } from "react";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const router = useRouter();
  const [open, setOpen] = useState(false);

  const links = [
    { href: "/", label: "Home" },
    { href: "/departments", label: "Departments" },
    { href: "/courses", label: "Courses" },
    { href: "/admission", label: "Admission" },
    { href: "/contact", label: "Contact" },
  ];

  return (
    <nav className="glass sticky top-0 z-50 border-b border-white/10">
      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 1.5rem", display: "flex", alignItems: "center", justifyContent: "space-between", height: "64px" }}>
        <Link href="/" style={{ display: "flex", alignItems: "center", gap: "0.6rem", textDecoration: "none" }}>
          <span style={{ fontSize: "1.5rem" }}>🎓</span>
          <span style={{ fontSize: "1.15rem", fontWeight: 700, color: "#fff" }}>
            N<span className="gradient-text">UB</span>
          </span>
        </Link>

        {/* Desktop links */}
        <div className="desktop-nav" style={{ display: "flex", alignItems: "center", gap: "0.25rem" }}>
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`link-underline ${router.pathname === link.href ? "active" : ""}`}
              style={{
                padding: "0.5rem 0.85rem",
                fontSize: "0.9rem",
                fontWeight: 500,
                color: router.pathname === link.href ? "#fff" : "#94a3b8",
                textDecoration: "none",
                borderRadius: "8px",
                transition: "color 0.2s",
              }}
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* Mobile toggle */}
        <button
          className="mobile-toggle"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
          style={{ display: "none", background: "none", border: "none", color: "#fff", padding: "0.5rem", cursor: "pointer" }}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="menu-slide" style={{ borderTop: "1px solid rgba(255,255,255,0.1)", padding: "1rem 1.5rem", display: "flex", flexDirection: "column", gap: "0.25rem" }}>
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              style={{
                padding: "0.65rem 0.85rem",
                borderRadius: "8px",
                fontSize: "0.9rem",
                fontWeight: 500,
                textDecoration: "none",
                color: router.pathname === link.href ? "#fff" : "#94a3b8",
                background: router.pathname === link.href ? "rgba(255,255,255,0.1)" : "transparent",
                transition: "all 0.2s",
              }}
            >
              {link.label}
            </Link>
          ))}
        </div>
      )}

      <style jsx>{`
        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
          .mobile-toggle { display: block !important; }
        }
      `}</style>
    </nav>
  );
}
