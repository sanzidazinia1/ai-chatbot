import { createContext, useContext, useState, useCallback } from "react";
import { CheckCircle2, XCircle, Info, X } from "lucide-react";

const ToastContext = createContext(null);

export function useToast() {
  return useContext(ToastContext);
}

const icons = {
  success: <CheckCircle2 size={18} style={{ color: "#10b981" }} />,
  error: <XCircle size={18} style={{ color: "#ef4444" }} />,
  info: <Info size={18} style={{ color: "#6366f1" }} />,
};

const bgColors = {
  success: "#f0fdf4",
  error: "#fef2f2",
  info: "#eef2ff",
};

const borderColors = {
  success: "#bbf7d0",
  error: "#fecaca",
  info: "#c7d2fe",
};

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);

  const addToast = useCallback((message, type = "success", duration = 3000) => {
    const id = Date.now() + Math.random();
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, duration);
  }, []);

  const removeToast = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const toast = {
    success: (msg) => addToast(msg, "success"),
    error: (msg) => addToast(msg, "error", 4000),
    info: (msg) => addToast(msg, "info"),
  };

  return (
    <ToastContext.Provider value={toast}>
      {children}

      {/* Toast container */}
      <div style={styles.container}>
        {toasts.map((t) => (
          <div
            key={t.id}
            style={{
              ...styles.toast,
              background: bgColors[t.type],
              borderColor: borderColors[t.type],
            }}
          >
            {icons[t.type]}
            <span style={styles.message}>{t.message}</span>
            <button onClick={() => removeToast(t.id)} style={styles.closeBtn}>
              <X size={14} />
            </button>
          </div>
        ))}
      </div>

      <style jsx global>{`
        @keyframes toast-slide {
          from { opacity: 0; transform: translateX(100%); }
          to { opacity: 1; transform: translateX(0); }
        }
      `}</style>
    </ToastContext.Provider>
  );
}

const styles = {
  container: {
    position: "fixed",
    top: "1rem",
    right: "1rem",
    zIndex: 2000,
    display: "flex",
    flexDirection: "column",
    gap: "0.5rem",
    maxWidth: "380px",
    width: "100%",
    pointerEvents: "none",
  },
  toast: {
    display: "flex",
    alignItems: "center",
    gap: "0.65rem",
    padding: "0.75rem 1rem",
    borderRadius: "10px",
    border: "1px solid",
    boxShadow: "0 4px 16px rgba(0,0,0,0.08)",
    animation: "toast-slide 0.3s ease-out",
    pointerEvents: "auto",
  },
  message: {
    flex: 1,
    fontSize: "0.85rem",
    fontWeight: "500",
    color: "#1e293b",
    lineHeight: "1.4",
  },
  closeBtn: {
    background: "none",
    border: "none",
    color: "#94a3b8",
    cursor: "pointer",
    padding: "2px",
    display: "flex",
    alignItems: "center",
    flexShrink: 0,
  },
};
