import Head from "next/head";
import Link from "next/link";
import { ArrowRight, BookOpen, FlaskConical, Globe2, Briefcase, Library, Bot } from "lucide-react";

const features = [
  { icon: <BookOpen size={24} />, title: "Quality Education", desc: "Accredited programs with industry-aligned curricula designed by expert faculty.", color: "#6366f1" },
  { icon: <FlaskConical size={24} />, title: "Research & Innovation", desc: "State-of-the-art labs and research centers fostering innovation and discovery.", color: "#8b5cf6" },
  { icon: <Globe2 size={24} />, title: "Global Network", desc: "International partnerships and exchange programs with universities worldwide.", color: "#3b82f6" },
  { icon: <Briefcase size={24} />, title: "Career Support", desc: "Dedicated placement cell with 90%+ placement rate for graduating students.", color: "#10b981" },
  { icon: <Library size={24} />, title: "Modern Library", desc: "50,000+ books, digital journals, and 24/7 online resource access.", color: "#f59e0b" },
  { icon: <Bot size={24} />, title: "AI Assistant", desc: "Get instant answers about admissions, courses, and campus life through our chatbot.", color: "#ec4899" },
];

export default function Home() {
  return (
    <>
      <Head>
        <title>Northern University Bangladesh – Home</title>
        <meta name="description" content="Northern University Bangladesh – Knowledge for Innovation and Change." />
      </Head>

      {/* Hero Section */}
      <section className="hero-gradient" style={{ position: "relative", overflow: "hidden", padding: "7rem 1.5rem", textAlign: "center", color: "#fff" }}>
        {/* Decorative blobs */}
        <div className="animate-float" style={{ position: "absolute", top: "5rem", left: "5%", width: "300px", height: "300px", background: "rgba(99,102,241,0.15)", borderRadius: "50%", filter: "blur(80px)" }} />
        <div style={{ position: "absolute", bottom: "2rem", right: "5%", width: "400px", height: "400px", background: "rgba(139,92,246,0.1)", borderRadius: "50%", filter: "blur(80px)", animation: "float 4s ease-in-out infinite 1s" }} />

        <div style={{ position: "relative", maxWidth: "750px", margin: "0 auto" }}>
          <span style={{
            display: "inline-block",
            background: "rgba(99,102,241,0.2)",
            color: "#a5b4fc",
            padding: "0.4rem 1.25rem",
            borderRadius: "20px",
            fontSize: "0.85rem",
            fontWeight: 600,
            marginBottom: "1.5rem",
            border: "1px solid rgba(99,102,241,0.3)",
          }}>
            Admissions Open 2026
          </span>

          <h1 style={{ fontSize: "clamp(2.5rem, 5vw, 3.75rem)", fontWeight: 800, marginBottom: "1.25rem", lineHeight: 1.15 }}>
            Welcome to <br />
            <span className="gradient-text">Northern University</span>
          </h1>

          <p style={{ fontSize: "1.15rem", color: "#cbd5e1", lineHeight: 1.7, marginBottom: "2.5rem", maxWidth: "600px", marginLeft: "auto", marginRight: "auto" }}>
            Empowering the next generation of leaders through world-class education,
            cutting-edge research, and a vibrant campus community.
          </p>

          <div style={{ display: "flex", gap: "1rem", justifyContent: "center", flexWrap: "wrap" }}>
            <Link href="/admission" className="btn-gradient" style={{ padding: "0.85rem 2rem", borderRadius: "12px", color: "#fff", fontWeight: 600, textDecoration: "none", display: "inline-flex", alignItems: "center", gap: "0.5rem", fontSize: "0.95rem" }}>
              Apply Now <ArrowRight size={18} />
            </Link>
            <Link href="/courses" className="btn-outline" style={{ padding: "0.85rem 2rem", borderRadius: "12px", color: "#fff", fontWeight: 600, textDecoration: "none", fontSize: "0.95rem" }}>
              Explore Courses
            </Link>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section style={{ maxWidth: "1000px", margin: "-3rem auto 0", padding: "0 1.5rem", position: "relative", zIndex: 1 }}>
        <div className="stagger" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))", gap: "1rem" }}>
          {[
            { num: "6+", label: "Departments" },
            { num: "50+", label: "Courses" },
            { num: "200+", label: "Faculty Members" },
            { num: "5000+", label: "Students" },
          ].map((s) => (
            <div key={s.label} style={{
              background: "#fff",
              borderRadius: "16px",
              padding: "1.5rem 1rem",
              textAlign: "center",
              boxShadow: "0 10px 40px rgba(0,0,0,0.08)",
              border: "1px solid #f1f5f9",
            }}>
              <div className="gradient-text" style={{ fontSize: "2rem", fontWeight: 800 }}>{s.num}</div>
              <div style={{ color: "#475569", fontSize: "0.85rem", marginTop: "0.25rem" }}>{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section style={{ padding: "6rem 1.5rem" }}>
        <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "3.5rem" }}>
            <h2 style={{ fontSize: "clamp(1.75rem, 3vw, 2.25rem)", fontWeight: 700, color: "#0f172a", marginBottom: "0.75rem" }}>
              Why NUB?
            </h2>
            <div className="section-divider" />
            <p style={{ color: "#475569", maxWidth: "500px", margin: "0 auto", fontSize: "1rem" }}>
              Discover what makes us the preferred choice for thousands of students
            </p>
          </div>

          <div className="stagger" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: "1.25rem" }}>
            {features.map((f) => (
              <div key={f.title} className="card-hover" style={{
                background: "#fff",
                borderRadius: "16px",
                padding: "2rem",
                border: "1px solid #f1f5f9",
              }}>
                <div style={{
                  width: "48px",
                  height: "48px",
                  borderRadius: "12px",
                  background: `${f.color}15`,
                  color: f.color,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  marginBottom: "1.25rem",
                }}>
                  {f.icon}
                </div>
                <h3 style={{ fontSize: "1.1rem", fontWeight: 600, color: "#0f172a", marginBottom: "0.5rem" }}>{f.title}</h3>
                <p style={{ color: "#475569", fontSize: "0.9rem", lineHeight: 1.7, margin: 0 }}>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Announcements */}
      <section style={{ padding: "5rem 1.5rem", background: "#f8fafc" }}>
        <div style={{ maxWidth: "800px", margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "3rem" }}>
            <h2 style={{ fontSize: "clamp(1.75rem, 3vw, 2.25rem)", fontWeight: 700, color: "#0f172a", marginBottom: "0.75rem" }}>
              Latest Announcements
            </h2>
            <div className="section-divider" />
          </div>

          <div className="stagger" style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
            {[
              { date: "Apr 10, 2026", text: "Spring semester admission deadline extended to May 15, 2026." },
              { date: "Apr 5, 2026", text: "Annual Science & Technology Festival scheduled for April 20-22." },
              { date: "Mar 28, 2026", text: "New scholarship program launched for CSE and Pharmacy students." },
              { date: "Mar 15, 2026", text: "University ranked among top 50 private universities in Bangladesh." },
            ].map((a, i) => (
              <div key={i} className="card-hover" style={{
                background: "#fff",
                borderRadius: "12px",
                padding: "1.25rem 1.5rem",
                display: "flex",
                alignItems: "flex-start",
                gap: "1rem",
                border: "1px solid #f1f5f9",
              }}>
                <span style={{
                  background: "#eef2ff",
                  color: "#6366f1",
                  borderRadius: "8px",
                  padding: "0.35rem 0.75rem",
                  fontSize: "0.75rem",
                  fontWeight: 700,
                  whiteSpace: "nowrap",
                  flexShrink: 0,
                }}>
                  {a.date}
                </span>
                <p style={{ color: "#475569", fontSize: "0.925rem", margin: 0, lineHeight: 1.5 }}>{a.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="hero-gradient" style={{ position: "relative", overflow: "hidden", padding: "6rem 1.5rem", textAlign: "center", color: "#fff" }}>
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(135deg, rgba(99,102,241,0.3), rgba(139,92,246,0.3))" }} />
        <div style={{ position: "relative", maxWidth: "600px", margin: "0 auto" }}>
          <h2 style={{ fontSize: "clamp(1.75rem, 3vw, 2.5rem)", fontWeight: 700, marginBottom: "0.75rem" }}>
            Ready to Start Your Journey?
          </h2>
          <p style={{ fontSize: "1.1rem", color: "rgba(255,255,255,0.8)", marginBottom: "2.5rem" }}>
            Join thousands of students who chose NUB for their future.
          </p>
          <div style={{ display: "flex", gap: "1rem", justifyContent: "center", flexWrap: "wrap" }}>
            <Link href="/admission" className="btn-gradient" style={{ padding: "0.85rem 2rem", borderRadius: "12px", color: "#fff", fontWeight: 600, textDecoration: "none", display: "inline-flex", alignItems: "center", gap: "0.5rem", fontSize: "0.95rem" }}>
              Get Started <ArrowRight size={18} />
            </Link>
            <Link href="/contact" className="btn-outline" style={{ padding: "0.85rem 2rem", borderRadius: "12px", color: "#fff", fontWeight: 600, textDecoration: "none", fontSize: "0.95rem" }}>
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
