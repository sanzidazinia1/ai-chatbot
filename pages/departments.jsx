import Head from "next/head";
import { Users } from "lucide-react";

const departments = [
  {
    name: "Computer Science & Engineering",
    code: "CSE",
    head: "Dr. Md. Rafiqul Islam",
    students: 850,
    description: "Focuses on software engineering, AI, data science, networking, and cybersecurity. Features modern labs with industry-standard tools.",
    programs: ["B.Sc. in CSE", "M.Sc. in CSE", "PhD in CSE"],
    color: "#6366f1",
  },
  {
    name: "Business Administration",
    code: "BBA",
    head: "Prof. Fatima Rahman",
    students: 720,
    description: "Comprehensive business education covering marketing, finance, HRM, and entrepreneurship. Strong industry connections and internship programs.",
    programs: ["BBA", "MBA", "EMBA"],
    color: "#8b5cf6",
  },
  {
    name: "English Language & Literature",
    code: "ENG",
    head: "Dr. Sarah Begum",
    students: 340,
    description: "Explores English literature, linguistics, and creative writing. Develops critical thinking and communication skills for diverse careers.",
    programs: ["B.A. in English", "M.A. in English"],
    color: "#10b981",
  },
  {
    name: "Law & Justice",
    code: "LAW",
    head: "Dr. Kamal Hossain",
    students: 480,
    description: "Prepares students for legal practice, judiciary, and corporate law. Includes moot court facilities and legal aid clinics.",
    programs: ["LL.B. (Hons)", "LL.M."],
    color: "#f59e0b",
  },
  {
    name: "Pharmacy",
    code: "PHR",
    head: "Dr. Nasreen Akter",
    students: 290,
    description: "Training in pharmaceutical sciences, drug development, and clinical pharmacy. State-of-the-art laboratories and research facilities.",
    programs: ["B.Pharm", "M.Pharm"],
    color: "#ec4899",
  },
  {
    name: "Architecture",
    code: "ARC",
    head: "Prof. Iqbal Ahmed",
    students: 210,
    description: "Blends creative design with technical skills in sustainable architecture, urban planning, and interior design.",
    programs: ["B.Arch", "M.Arch"],
    color: "#06b6d4",
  },
];

export default function Departments() {
  return (
    <>
      <Head>
        <title>Departments – Northern University Bangladesh</title>
        <meta name="description" content="Explore our academic departments and faculties." />
      </Head>

      <section className="hero-gradient" style={{ position: "relative", overflow: "hidden", padding: "5rem 1.5rem", textAlign: "center", color: "#fff" }}>
        <div style={{ position: "absolute", top: "2rem", right: "10%", width: "250px", height: "250px", background: "rgba(139,92,246,0.1)", borderRadius: "50%", filter: "blur(80px)" }} />
        <div style={{ position: "relative" }}>
          <h1 style={{ fontSize: "clamp(2rem, 4vw, 3rem)", fontWeight: 800, marginBottom: "0.5rem" }}>Our Departments</h1>
          <p style={{ color: "#cbd5e1", fontSize: "1.1rem", maxWidth: "500px", margin: "0 auto" }}>
            Six faculties offering world-class education across science, business, arts, and more.
          </p>
        </div>
      </section>

      <section style={{ padding: "4rem 1.5rem" }}>
        <div className="stagger" style={{ maxWidth: "1100px", margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(340px, 1fr))", gap: "1.5rem" }}>
          {departments.map((dept) => (
            <div key={dept.code} className="card-hover border-gradient-top" style={{
              background: "#fff",
              borderRadius: "16px",
              padding: "1.75rem",
              border: "1px solid #f1f5f9",
              overflow: "hidden",
            }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1rem" }}>
                <span style={{
                  background: dept.color,
                  color: "#fff",
                  padding: "0.3rem 0.85rem",
                  borderRadius: "8px",
                  fontSize: "0.8rem",
                  fontWeight: 700,
                  letterSpacing: "0.03em",
                }}>
                  {dept.code}
                </span>
                <span style={{ display: "flex", alignItems: "center", gap: "0.35rem", color: "#64748b", fontSize: "0.8rem" }}>
                  <Users size={14} />
                  {dept.students}
                </span>
              </div>

              <h2 style={{ fontSize: "1.15rem", fontWeight: 700, color: "#0f172a", marginBottom: "0.3rem" }}>{dept.name}</h2>
              <p style={{ color: dept.color, fontSize: "0.85rem", fontWeight: 500, marginBottom: "0.75rem" }}>{dept.head}</p>
              <p style={{ color: "#475569", fontSize: "0.9rem", lineHeight: 1.65, marginBottom: "1.25rem" }}>{dept.description}</p>

              <div style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem" }}>
                {dept.programs.map((p) => (
                  <span key={p} style={{
                    background: "#f8fafc",
                    color: "#475569",
                    padding: "0.3rem 0.75rem",
                    borderRadius: "20px",
                    fontSize: "0.775rem",
                    fontWeight: 500,
                    border: "1px solid #e2e8f0",
                  }}>
                    {p}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
