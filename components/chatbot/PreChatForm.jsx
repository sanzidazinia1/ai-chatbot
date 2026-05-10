import { useState } from "react";

export default function PreChatForm({ onSubmit }) {
  const [name, setName] = useState("");
  const [mobile, setMobile] = useState("");
  const [email, setEmail] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({ name: name.trim(), mobile: mobile.trim(), email: email.trim() });
  };

  return (
    <div style={styles.wrapper}>
      <div style={styles.header}>
        <span style={styles.emoji}>🎓</span>
        <h3 style={styles.title}>Welcome to NUB Assistant</h3>
        <p style={styles.subtitle}>Please provide your details to start chatting</p>
      </div>

      <form onSubmit={handleSubmit} style={styles.form}>
        <div style={styles.field}>
          <label style={styles.label}>Full Name *</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            style={styles.input}
            placeholder="Enter your full name"
            required
          />
        </div>

        <div style={styles.field}>
          <label style={styles.label}>Mobile Number *</label>
          <input
            type="tel"
            value={mobile}
            onChange={(e) => setMobile(e.target.value)}
            style={styles.input}
            placeholder="01XXXXXXXXX"
            required
          />
        </div>

        <div style={styles.field}>
          <label style={styles.label}>Email *</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            style={styles.input}
            placeholder="you@example.com"
            required
          />
        </div>

        <button type="submit" style={styles.button}>
          Start Chat
        </button>
      </form>
    </div>
  );
}

const styles = {
  wrapper: {
    flex: 1,
    display: "flex",
    flexDirection: "column",
    padding: "1.5rem",
    overflow: "auto",
  },
  header: {
    textAlign: "center",
    marginBottom: "1.25rem",
  },
  emoji: {
    fontSize: "2.5rem",
    display: "block",
    marginBottom: "0.5rem",
  },
  title: {
    fontSize: "1.1rem",
    fontWeight: 700,
    color: "#0f172a",
    margin: "0 0 0.25rem",
  },
  subtitle: {
    fontSize: "0.8rem",
    color: "#64748b",
    margin: 0,
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "0.85rem",
  },
  field: {
    display: "flex",
    flexDirection: "column",
    gap: "0.3rem",
  },
  label: {
    fontSize: "0.75rem",
    fontWeight: 600,
    color: "#374151",
    textTransform: "uppercase",
    letterSpacing: "0.03em",
  },
  input: {
    padding: "0.6rem 0.75rem",
    border: "1px solid #e2e8f0",
    borderRadius: "10px",
    fontSize: "0.85rem",
    outline: "none",
    transition: "border-color 0.2s, box-shadow 0.2s",
    background: "#f8fafc",
  },
  button: {
    marginTop: "0.5rem",
    padding: "0.7rem",
    background: "linear-gradient(135deg, #6c63ff, #3b82f6)",
    color: "#fff",
    border: "none",
    borderRadius: "10px",
    fontSize: "0.9rem",
    fontWeight: 600,
    cursor: "pointer",
    transition: "opacity 0.2s",
  },
};
