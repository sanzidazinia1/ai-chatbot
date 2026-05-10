import Head from "next/head";
import Link from "next/link";
import { CheckCircle2, Calendar, GraduationCap, ArrowRight } from "lucide-react";

const steps = [
  { title: "Online Application", desc: "Fill out the online application form with your personal and academic details." },
  { title: "Submit Documents", desc: "Upload SSC/HSC certificates, National ID or Birth Certificate, and passport-size photos." },
  { title: "Pay Application Fee", desc: "Pay the non-refundable application fee of BDT 1,500 via bKash, Nagad, or bank transfer." },
  { title: "Admission Test", desc: "Appear for the university admission test (MCQ + Written) on the scheduled date." },
  { title: "Result & Enrollment", desc: "Check results online. Selected students complete enrollment by paying tuition fees." },
];

const dates = [
  { event: "Application Opens", date: "January 1, 2026" },
  { event: "Application Deadline", date: "May 15, 2026" },
  { event: "Admission Test", date: "June 1, 2026" },
  { event: "Results Published", date: "June 15, 2026" },
  { event: "Enrollment Deadline", date: "July 1, 2026" },
  { event: "Classes Begin", date: "July 15, 2026" },
];

export default function Admission() {
  return (
    <>
      <Head>
        <title>Admission – Northern University Bangladesh</title>
        <meta name="description" content="Apply to Northern University Bangladesh. Admissions open for 2026." />
      </Head>

      <section className="hero-gradient" style={{ position: "relative", overflow: "hidden", padding: "5rem 1.5rem", textAlign: "center", color: "#fff" }}>
        <div style={{ position: "absolute", top: 0, left: "50%", transform: "translateX(-50%)", width: "600px", height: "600px", background: "rgba(16,185,129,0.08)", borderRadius: "50%", filter: "blur(100px)" }} />
        <div style={{ position: "relative" }}>
          <span style={{
            display: "inline-block",
            background: "rgba(16,185,129,0.2)",
            color: "#6ee7b7",
            padding: "0.4rem 1.25rem",
            borderRadius: "20px",
            fontSize: "0.85rem",
            fontWeight: 600,
            marginBottom: "1.25rem",
            border: "1px solid rgba(16,185,129,0.3)",
          }}>
            Now Accepting Applications
          </span>
          <h1 style={{ fontSize: "clamp(2rem, 4vw, 3rem)", fontWeight: 800, marginBottom: "0.5rem" }}>Admission 2026</h1>
          <p style={{ color: "#cbd5e1", fontSize: "1.1rem", maxWidth: "500px", margin: "0 auto" }}>
            Start your journey with Northern University Bangladesh. Follow the steps below to apply.
          </p>
        </div>
      </section>

      <section style={{ padding: "4rem 1.5rem" }}>
        <div style={{ maxWidth: "800px", margin: "0 auto" }}>

          {/* Timeline */}
          <h2 style={{ fontSize: "1.5rem", fontWeight: 700, color: "#0f172a", marginBottom: "0.5rem" }}>Admission Process</h2>
          <div className="section-divider" style={{ margin: "0 0 2rem" }} />

          <div style={{ position: "relative", marginLeft: "1.25rem", marginBottom: "4rem" }}>
            {/* Vertical line */}
            <div style={{
              position: "absolute",
              left: "19px",
              top: 0,
              bottom: 0,
              width: "2px",
              background: "linear-gradient(to bottom, #6366f1, #8b5cf6, #3b82f6)",
              borderRadius: "2px",
            }} />

            <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
              {steps.map((item, i) => (
                <div key={i} style={{ display: "flex", gap: "1.25rem", alignItems: "flex-start", position: "relative" }}>
                  <div className="btn-gradient" style={{
                    width: "40px",
                    height: "40px",
                    borderRadius: "50%",
                    color: "#fff",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontWeight: 700,
                    fontSize: "0.9rem",
                    flexShrink: 0,
                    zIndex: 1,
                    boxShadow: "0 4px 15px rgba(99,102,241,0.3)",
                  }}>
                    {i + 1}
                  </div>
                  <div className="card-hover" style={{
                    background: "#fff",
                    borderRadius: "14px",
                    padding: "1.25rem 1.5rem",
                    border: "1px solid #f1f5f9",
                    flex: 1,
                  }}>
                    <h3 style={{ fontSize: "1.05rem", fontWeight: 600, color: "#0f172a", marginBottom: "0.3rem" }}>{item.title}</h3>
                    <p style={{ color: "#475569", fontSize: "0.9rem", lineHeight: 1.6, margin: 0 }}>{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Requirements */}
          <h2 style={{ fontSize: "1.5rem", fontWeight: 700, color: "#0f172a", marginBottom: "0.5rem" }}>Eligibility Requirements</h2>
          <div className="section-divider" style={{ margin: "0 0 2rem" }} />

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "1.25rem", marginBottom: "4rem" }}>
            {[
              {
                title: "Undergraduate",
                items: [
                  "Minimum GPA 3.00 in both SSC and HSC",
                  "HSC passed within last 2 years",
                  "Science background required for CSE, Pharmacy, Architecture",
                  "Any background accepted for BBA, English, Law",
                ],
              },
              {
                title: "Postgraduate",
                items: [
                  "Relevant bachelor's degree from a recognized university",
                  "Minimum CGPA 2.50 (or equivalent)",
                  "Work experience preferred for MBA/EMBA",
                  "Research proposal required for M.Sc./PhD",
                ],
              },
            ].map((card) => (
              <div key={card.title} className="border-gradient-top" style={{
                background: "#fff",
                borderRadius: "16px",
                padding: "1.75rem",
                border: "1px solid #f1f5f9",
                boxShadow: "0 1px 4px rgba(0,0,0,0.04)",
                overflow: "hidden",
              }}>
                <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "1.25rem" }}>
                  <GraduationCap size={20} style={{ color: "#6366f1" }} />
                  <h3 style={{ fontSize: "1.1rem", fontWeight: 600, color: "#0f172a", margin: 0 }}>{card.title}</h3>
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: "0.65rem" }}>
                  {card.items.map((item, i) => (
                    <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: "0.6rem", fontSize: "0.9rem", color: "#475569" }}>
                      <CheckCircle2 size={16} style={{ color: "#10b981", marginTop: "2px", flexShrink: 0 }} />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Important Dates */}
          <h2 style={{ fontSize: "1.5rem", fontWeight: 700, color: "#0f172a", marginBottom: "0.5rem" }}>Important Dates</h2>
          <div className="section-divider" style={{ margin: "0 0 2rem" }} />

          <div style={{
            background: "#fff",
            borderRadius: "16px",
            overflow: "hidden",
            border: "1px solid #e2e8f0",
            boxShadow: "0 1px 4px rgba(0,0,0,0.04)",
            marginBottom: "4rem",
          }}>
            {dates.map((d, i) => (
              <div key={i} style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                padding: "1rem 1.5rem",
                borderBottom: i !== dates.length - 1 ? "1px solid #f1f5f9" : "none",
              }}>
                <span style={{ display: "flex", alignItems: "center", gap: "0.6rem", fontSize: "0.9rem", fontWeight: 500, color: "#374151" }}>
                  <Calendar size={15} style={{ color: "#64748b" }} />
                  {d.event}
                </span>
                <span style={{ fontSize: "0.9rem", fontWeight: 600, color: "#6366f1" }}>{d.date}</span>
              </div>
            ))}
          </div>

          {/* Scholarship CTA */}
          <div className="hero-gradient" style={{
            borderRadius: "20px",
            padding: "3rem 2rem",
            textAlign: "center",
            color: "#fff",
            position: "relative",
            overflow: "hidden",
          }}>
            <div style={{ position: "absolute", inset: 0, background: "linear-gradient(135deg, rgba(99,102,241,0.3), rgba(139,92,246,0.3))" }} />
            <div style={{ position: "relative" }}>
              <h3 style={{ fontSize: "1.5rem", fontWeight: 700, marginBottom: "0.75rem" }}>Scholarships Available</h3>
              <p style={{ color: "rgba(255,255,255,0.8)", fontSize: "0.95rem", lineHeight: 1.7, maxWidth: "500px", margin: "0 auto 1.5rem" }}>
                We offer merit-based scholarships (up to 100% tuition waiver), need-based financial aid,
                and special quotas for sports and cultural excellence.
              </p>
              <Link href="/contact" className="btn-gradient" style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "0.5rem",
                padding: "0.75rem 1.75rem",
                borderRadius: "12px",
                color: "#fff",
                fontWeight: 600,
                textDecoration: "none",
                fontSize: "0.9rem",
              }}>
                Contact Financial Aid <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
