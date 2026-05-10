import { useState } from "react";
import { useRouter } from "next/router";
import { useAuth } from "@/hooks/useAuth";
import { Lock, Mail, Eye, EyeOff, AlertCircle } from "lucide-react";

export default function AdminLogin() {
  const router = useRouter();
  const { login, isAuthenticated } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  if (isAuthenticated) {
    router.push("/admin/dashboard");
    return null;
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);

    try {
      await login(email, password);
      router.push("/admin/dashboard");
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div style={styles.page}>
      {/* Left decorative panel */}
      <div style={styles.leftPanel}>
        <div style={styles.leftContent}>
          <div style={styles.logoMark}>N</div>
          <h1 style={styles.leftTitle}>NUB Admin</h1>
          <p style={styles.leftSub}>
            Northern University Bangladesh<br />
            Chatbot Management System
          </p>
          <div style={styles.features}>
            <div style={styles.featureItem}>
              <div style={styles.featureDot} />
              <span>Manage knowledge base entries</span>
            </div>
            <div style={styles.featureItem}>
              <div style={styles.featureDot} />
              <span>Monitor chat conversations</span>
            </div>
            <div style={styles.featureItem}>
              <div style={styles.featureDot} />
              <span>Analytics dashboard</span>
            </div>
          </div>
        </div>
        {/* Decorative circles */}
        <div style={styles.deco1} />
        <div style={styles.deco2} />
      </div>

      {/* Right login form */}
      <div style={styles.rightPanel}>
        <div style={styles.formContainer}>
          <div style={styles.formHeader}>
            <h2 style={styles.formTitle}>Welcome back</h2>
            <p style={styles.formSubtitle}>Sign in to your admin account</p>
          </div>

          {error && (
            <div style={styles.errorBox}>
              <AlertCircle size={16} />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} style={styles.form}>
            <div style={styles.field}>
              <label style={styles.label}>Email address</label>
              <div style={styles.inputWrap}>
                <Mail size={18} style={styles.inputIcon} />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  style={styles.input}
                  placeholder="admin@nub.ac.bd"
                  required
                />
              </div>
            </div>

            <div style={styles.field}>
              <label style={styles.label}>Password</label>
              <div style={styles.inputWrap}>
                <Lock size={18} style={styles.inputIcon} />
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  style={styles.input}
                  placeholder="Enter your password"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  style={styles.eyeBtn}
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            <button type="submit" disabled={submitting} style={styles.submitBtn}>
              {submitting ? (
                <span style={styles.spinner} />
              ) : (
                "Sign In"
              )}
            </button>
          </form>

          <p style={styles.footer}>
            Northern University Bangladesh &copy; {new Date().getFullYear()}
          </p>
        </div>
      </div>

      <style jsx>{`
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
        @media (max-width: 768px) {
          .login-left { display: none !important; }
          .login-right { flex: 1 !important; }
        }
      `}</style>
    </div>
  );
}

const styles = {
  page: {
    display: "flex",
    minHeight: "100vh",
  },
  leftPanel: {
    flex: "0 0 44%",
    background: "linear-gradient(160deg, #0f172a 0%, #1e293b 40%, #334155 100%)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    position: "relative",
    overflow: "hidden",
    padding: "2rem",
  },
  leftContent: {
    position: "relative",
    zIndex: 2,
    maxWidth: "360px",
  },
  logoMark: {
    width: "52px",
    height: "52px",
    borderRadius: "14px",
    background: "linear-gradient(135deg, #6366f1, #8b5cf6)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontWeight: "800",
    fontSize: "1.4rem",
    color: "#fff",
    marginBottom: "1.5rem",
  },
  leftTitle: {
    fontSize: "2rem",
    fontWeight: "800",
    color: "#f8fafc",
    margin: "0 0 0.5rem",
    letterSpacing: "-0.02em",
  },
  leftSub: {
    fontSize: "0.95rem",
    color: "#94a3b8",
    lineHeight: "1.6",
    margin: "0 0 2rem",
  },
  features: {
    display: "flex",
    flexDirection: "column",
    gap: "0.85rem",
  },
  featureItem: {
    display: "flex",
    alignItems: "center",
    gap: "0.75rem",
    fontSize: "0.875rem",
    color: "#cbd5e1",
  },
  featureDot: {
    width: "8px",
    height: "8px",
    borderRadius: "50%",
    background: "#6366f1",
    flexShrink: 0,
  },
  deco1: {
    position: "absolute",
    width: "300px",
    height: "300px",
    borderRadius: "50%",
    background: "rgba(99, 102, 241, 0.08)",
    bottom: "-80px",
    left: "-60px",
  },
  deco2: {
    position: "absolute",
    width: "200px",
    height: "200px",
    borderRadius: "50%",
    background: "rgba(139, 92, 246, 0.06)",
    top: "-40px",
    right: "-50px",
  },
  rightPanel: {
    flex: 1,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: "2rem",
    background: "#f8fafc",
  },
  formContainer: {
    width: "100%",
    maxWidth: "400px",
  },
  formHeader: {
    marginBottom: "2rem",
  },
  formTitle: {
    fontSize: "1.65rem",
    fontWeight: "700",
    color: "#0f172a",
    margin: "0 0 0.35rem",
  },
  formSubtitle: {
    fontSize: "0.9rem",
    color: "#64748b",
    margin: 0,
  },
  errorBox: {
    display: "flex",
    alignItems: "center",
    gap: "0.5rem",
    background: "#fef2f2",
    border: "1px solid #fecaca",
    color: "#dc2626",
    padding: "0.75rem 1rem",
    borderRadius: "10px",
    marginBottom: "1.25rem",
    fontSize: "0.85rem",
    fontWeight: "500",
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "1.25rem",
  },
  field: {
    display: "flex",
    flexDirection: "column",
    gap: "0.4rem",
  },
  label: {
    fontSize: "0.8rem",
    fontWeight: "600",
    color: "#374151",
    letterSpacing: "0.01em",
  },
  inputWrap: {
    display: "flex",
    alignItems: "center",
    gap: "0.65rem",
    background: "#fff",
    border: "1.5px solid #e2e8f0",
    borderRadius: "10px",
    padding: "0 1rem",
    transition: "border-color 0.2s, box-shadow 0.2s",
  },
  inputIcon: {
    color: "#94a3b8",
    flexShrink: 0,
  },
  input: {
    flex: 1,
    border: "none",
    outline: "none",
    padding: "0.8rem 0",
    fontSize: "0.9rem",
    color: "#1e293b",
    background: "transparent",
  },
  eyeBtn: {
    background: "none",
    border: "none",
    cursor: "pointer",
    color: "#94a3b8",
    display: "flex",
    alignItems: "center",
    padding: 0,
  },
  submitBtn: {
    width: "100%",
    padding: "0.85rem",
    background: "linear-gradient(135deg, #6366f1, #8b5cf6)",
    color: "#fff",
    border: "none",
    borderRadius: "10px",
    fontSize: "0.95rem",
    fontWeight: "600",
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    marginTop: "0.5rem",
    transition: "opacity 0.15s",
  },
  spinner: {
    width: "20px",
    height: "20px",
    border: "2.5px solid rgba(255,255,255,0.3)",
    borderTopColor: "#fff",
    borderRadius: "50%",
    animation: "spin 0.6s linear infinite",
  },
  footer: {
    textAlign: "center",
    fontSize: "0.75rem",
    color: "#94a3b8",
    marginTop: "2.5rem",
  },
};
