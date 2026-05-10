import { AlertTriangle, X } from "lucide-react";

export default function ConfirmModal({ open, title, message, confirmText, cancelText, onConfirm, onCancel, danger }) {
  if (!open) return null;

  return (
    <>
      <div style={styles.overlay} onClick={onCancel} />
      <div style={styles.modal}>
        <button onClick={onCancel} style={styles.closeBtn}>
          <X size={18} />
        </button>

        <div style={{
          ...styles.iconWrap,
          background: danger ? "rgba(239, 68, 68, 0.1)" : "rgba(245, 158, 11, 0.1)",
        }}>
          <AlertTriangle size={24} style={{ color: danger ? "#ef4444" : "#f59e0b" }} />
        </div>

        <h3 style={styles.title}>{title || "Are you sure?"}</h3>
        <p style={styles.message}>{message}</p>

        <div style={styles.actions}>
          <button onClick={onCancel} style={styles.cancelBtn}>
            {cancelText || "Cancel"}
          </button>
          <button
            onClick={onConfirm}
            style={{
              ...styles.confirmBtn,
              background: danger ? "#ef4444" : "linear-gradient(135deg, #6366f1, #8b5cf6)",
            }}
          >
            {confirmText || "Confirm"}
          </button>
        </div>
      </div>
    </>
  );
}

const styles = {
  overlay: {
    position: "fixed",
    inset: 0,
    background: "rgba(0, 0, 0, 0.5)",
    backdropFilter: "blur(4px)",
    zIndex: 1000,
  },
  modal: {
    position: "fixed",
    top: "50%",
    left: "50%",
    transform: "translate(-50%, -50%)",
    background: "#fff",
    borderRadius: "16px",
    padding: "2rem",
    width: "100%",
    maxWidth: "420px",
    boxShadow: "0 20px 60px rgba(0,0,0,0.2)",
    zIndex: 1001,
    textAlign: "center",
  },
  closeBtn: {
    position: "absolute",
    top: "12px",
    right: "12px",
    background: "none",
    border: "none",
    color: "#94a3b8",
    cursor: "pointer",
    padding: "4px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    borderRadius: "6px",
  },
  iconWrap: {
    width: "56px",
    height: "56px",
    borderRadius: "50%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    margin: "0 auto 1rem",
  },
  title: {
    fontSize: "1.15rem",
    fontWeight: "700",
    color: "#0f172a",
    margin: "0 0 0.5rem",
  },
  message: {
    fontSize: "0.875rem",
    color: "#64748b",
    lineHeight: "1.6",
    margin: "0 0 1.5rem",
  },
  actions: {
    display: "flex",
    gap: "0.75rem",
    justifyContent: "center",
  },
  cancelBtn: {
    padding: "0.6rem 1.25rem",
    background: "#f1f5f9",
    border: "1px solid #e2e8f0",
    borderRadius: "10px",
    color: "#475569",
    fontSize: "0.875rem",
    fontWeight: "600",
    cursor: "pointer",
  },
  confirmBtn: {
    padding: "0.6rem 1.25rem",
    border: "none",
    borderRadius: "10px",
    color: "#fff",
    fontSize: "0.875rem",
    fontWeight: "600",
    cursor: "pointer",
  },
};
