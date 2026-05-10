import Head from "next/head";
import { useState } from "react";
import { Clock, BookOpen, CreditCard } from "lucide-react";

const allCourses = [
  { name: "B.Sc. in Computer Science & Engineering", dept: "CSE", duration: "4 Years", credits: 160, fee: "6,000/credit" },
  { name: "M.Sc. in Computer Science & Engineering", dept: "CSE", duration: "2 Years", credits: 60, fee: "7,000/credit" },
  { name: "Bachelor of Business Administration", dept: "BBA", duration: "4 Years", credits: 130, fee: "5,500/credit" },
  { name: "Master of Business Administration", dept: "BBA", duration: "2 Years", credits: 60, fee: "6,500/credit" },
  { name: "Executive MBA", dept: "BBA", duration: "1.5 Years", credits: 45, fee: "8,000/credit" },
  { name: "B.A. in English Language & Literature", dept: "ENG", duration: "4 Years", credits: 130, fee: "4,500/credit" },
  { name: "M.A. in English Language & Literature", dept: "ENG", duration: "2 Years", credits: 60, fee: "5,000/credit" },
  { name: "LL.B. (Honours)", dept: "LAW", duration: "4 Years", credits: 140, fee: "5,500/credit" },
  { name: "LL.M.", dept: "LAW", duration: "1 Year", credits: 36, fee: "6,000/credit" },
  { name: "Bachelor of Pharmacy", dept: "PHR", duration: "4 Years", credits: 160, fee: "6,500/credit" },
  { name: "Master of Pharmacy", dept: "PHR", duration: "2 Years", credits: 60, fee: "7,500/credit" },
  { name: "Bachelor of Architecture", dept: "ARC", duration: "5 Years", credits: 180, fee: "7,000/credit" },
  { name: "Master of Architecture", dept: "ARC", duration: "2 Years", credits: 60, fee: "8,000/credit" },
];

const deptColors = {
  CSE: { bg: "#eef2ff", text: "#4f46e5", border: "#c7d2fe" },
  BBA: { bg: "#f5f3ff", text: "#7c3aed", border: "#ddd6fe" },
  ENG: { bg: "#ecfdf5", text: "#059669", border: "#a7f3d0" },
  LAW: { bg: "#fffbeb", text: "#d97706", border: "#fde68a" },
  PHR: { bg: "#fdf2f8", text: "#db2777", border: "#fbcfe8" },
  ARC: { bg: "#ecfeff", text: "#0891b2", border: "#a5f3fc" },
};

const deptNames = ["All", "CSE", "BBA", "ENG", "LAW", "PHR", "ARC"];

export default function Courses() {
  const [filter, setFilter] = useState("All");
  const filtered = filter === "All" ? allCourses : allCourses.filter((c) => c.dept === filter);

  return (
    <>
      <Head>
        <title>Courses – Northern University Bangladesh</title>
        <meta name="description" content="Browse our undergraduate and postgraduate programs." />
      </Head>

      <section className="hero-gradient" style={{ position: "relative", overflow: "hidden", padding: "5rem 1.5rem", textAlign: "center", color: "#fff" }}>
        <div style={{ position: "absolute", bottom: 0, left: "10%", width: "350px", height: "350px", background: "rgba(59,130,246,0.1)", borderRadius: "50%", filter: "blur(80px)" }} />
        <div style={{ position: "relative" }}>
          <h1 style={{ fontSize: "clamp(2rem, 4vw, 3rem)", fontWeight: 800, marginBottom: "0.5rem" }}>Our Courses</h1>
          <p style={{ color: "#cbd5e1", fontSize: "1.1rem" }}>
            {allCourses.length} programs across undergraduate and postgraduate levels
          </p>
        </div>
      </section>

      <section style={{ padding: "3rem 1.5rem" }}>
        <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
          {/* Filter pills */}
          <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap", marginBottom: "2rem" }}>
            {deptNames.map((d) => (
              <button
                key={d}
                onClick={() => setFilter(d)}
                className={filter === d ? "btn-gradient" : ""}
                style={{
                  padding: "0.5rem 1.25rem",
                  borderRadius: "20px",
                  fontSize: "0.85rem",
                  fontWeight: 500,
                  cursor: "pointer",
                  border: filter === d ? "none" : "1px solid #e2e8f0",
                  background: filter === d ? undefined : "#fff",
                  color: filter === d ? "#fff" : "#475569",
                  transition: "all 0.2s",
                }}
              >
                {d}
              </button>
            ))}
          </div>

          {/* Course cards */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 480px), 1fr))", gap: "1rem" }}>
            {filtered.map((course, i) => {
              const colors = deptColors[course.dept];
              return (
                <div key={i} className="card-hover" style={{
                  background: "#fff",
                  borderRadius: "14px",
                  padding: "1.5rem",
                  border: "1px solid #f1f5f9",
                  display: "flex",
                  flexDirection: "column",
                }}>
                  <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: "0.75rem", marginBottom: "1rem" }}>
                    <h3 style={{ fontSize: "0.95rem", fontWeight: 600, color: "#0f172a", lineHeight: 1.4, margin: 0 }}>{course.name}</h3>
                    <span style={{
                      background: colors.bg,
                      color: colors.text,
                      border: `1px solid ${colors.border}`,
                      padding: "0.2rem 0.6rem",
                      borderRadius: "6px",
                      fontSize: "0.75rem",
                      fontWeight: 700,
                      flexShrink: 0,
                    }}>
                      {course.dept}
                    </span>
                  </div>
                  <div style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "1.25rem",
                    fontSize: "0.825rem",
                    color: "#475569",
                    marginTop: "auto",
                    paddingTop: "0.75rem",
                    borderTop: "1px solid #f8fafc",
                  }}>
                    <span style={{ display: "flex", alignItems: "center", gap: "0.35rem" }}>
                      <Clock size={14} style={{ color: "#64748b" }} />
                      {course.duration}
                    </span>
                    <span style={{ display: "flex", alignItems: "center", gap: "0.35rem" }}>
                      <BookOpen size={14} style={{ color: "#64748b" }} />
                      {course.credits} credits
                    </span>
                    <span style={{ display: "flex", alignItems: "center", gap: "0.35rem" }}>
                      <CreditCard size={14} style={{ color: "#64748b" }} />
                      BDT {course.fee}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Note */}
          <div style={{
            marginTop: "2rem",
            padding: "1.25rem 1.5rem",
            background: "#fffbeb",
            borderRadius: "12px",
            border: "1px solid #fde68a",
            fontSize: "0.875rem",
            color: "#92400e",
            lineHeight: 1.6,
          }}>
            <strong>Note:</strong> Fees are subject to change. Contact the finance office for the latest fee structure.
            Scholarship opportunities are available for meritorious students.
          </div>
        </div>
      </section>
    </>
  );
}
