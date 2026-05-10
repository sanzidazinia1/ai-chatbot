import { useState, useEffect, useCallback } from "react";
import { useRouter } from "next/router";
import { useAuth } from "@/hooks/useAuth";
import AdminLayout from "@/components/admin/AdminLayout";
import ConfirmModal from "@/components/admin/ConfirmModal";
import { useToast } from "@/components/admin/Toast";
import { Plus, X, Pencil, Trash2, ToggleLeft, ToggleRight, ChevronLeft, ChevronRight, Tag } from "lucide-react";

export default function AdminKnowledge() {
  const router = useRouter();
  const { user, loading, isAuthenticated, authFetch } = useAuth();
  const toast = useToast();
  const [entries, setEntries] = useState([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const limit = 10;
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState({ keywords: "", reply: "", category: "" });
  const [showForm, setShowForm] = useState(false);
  const [deleteId, setDeleteId] = useState(null);

  const loadEntries = useCallback(async () => {
    const res = await authFetch(`/api/admin/knowledge?page=${page}&limit=${limit}`);
    if (res.ok) {
      const data = await res.json();
      setEntries(data.entries);
      setTotal(data.total);
      setTotalPages(data.totalPages);
    }
  }, [authFetch, page]);

  useEffect(() => {
    if (!loading && !isAuthenticated) router.push("/admin/login");
  }, [loading, isAuthenticated, router]);

  useEffect(() => {
    if (isAuthenticated) loadEntries();
  }, [isAuthenticated, loadEntries]);

  const resetForm = () => {
    setForm({ keywords: "", reply: "", category: "" });
    setEditingId(null);
    setShowForm(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const body = {
      keywords: form.keywords.split(",").map((k) => k.trim()).filter(Boolean),
      reply: form.reply,
      category: form.category || "general",
    };

    try {
      if (editingId) {
        const res = await authFetch(`/api/admin/knowledge/${editingId}`, { method: "PUT", body: JSON.stringify(body) });
        if (res.ok) toast?.success("Entry updated successfully");
        else toast?.error("Failed to update entry");
      } else {
        const res = await authFetch("/api/admin/knowledge", { method: "POST", body: JSON.stringify(body) });
        if (res.ok) toast?.success("Entry created successfully");
        else toast?.error("Failed to create entry");
      }
    } catch {
      toast?.error("Something went wrong");
    }

    resetForm();
    loadEntries();
  };

  const handleEdit = (entry) => {
    setForm({
      keywords: entry.keywords.join(", "),
      reply: entry.reply,
      category: entry.category || "",
    });
    setEditingId(entry.id);
    setShowForm(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDelete = async (id) => {
    setDeleteId(id);
  };

  const confirmDelete = async () => {
    try {
      const res = await authFetch(`/api/admin/knowledge/${deleteId}`, { method: "DELETE" });
      if (res.ok) toast?.success("Entry deleted");
      else toast?.error("Failed to delete entry");
    } catch {
      toast?.error("Something went wrong");
    }
    setDeleteId(null);
    loadEntries();
  };

  const toggleActive = async (entry) => {
    try {
      const res = await authFetch(`/api/admin/knowledge/${entry.id}`, {
        method: "PUT",
        body: JSON.stringify({ isActive: !entry.isActive }),
      });
      if (res.ok) toast?.success(entry.isActive ? "Entry disabled" : "Entry enabled");
      else toast?.error("Failed to update entry");
    } catch {
      toast?.error("Something went wrong");
    }
    loadEntries();
  };

  if (loading || !isAuthenticated) {
    return <div style={styles.loading}>Loading...</div>;
  }

  return (
    <AdminLayout>
      {/* Page header */}
      <div style={styles.pageHeader}>
        <div>
          <h1 style={styles.pageTitle}>Knowledge Base</h1>
          <p style={styles.pageSubtitle}>{total} entries total</p>
        </div>
        <button
          onClick={() => { showForm ? resetForm() : setShowForm(true); }}
          style={showForm ? styles.cancelBtn : styles.addBtn}
        >
          {showForm ? <><X size={16} /> Cancel</> : <><Plus size={16} /> Add Entry</>}
        </button>
      </div>

      {/* Form */}
      {showForm && (
        <div style={styles.formCard}>
          <h3 style={styles.formTitle}>
            {editingId ? "Edit Entry" : "New Entry"}
          </h3>
          <form onSubmit={handleSubmit} style={styles.form}>
            <div style={styles.formRow}>
              <div style={styles.field}>
                <label style={styles.label}>Keywords</label>
                <input
                  value={form.keywords}
                  onChange={(e) => setForm({ ...form, keywords: e.target.value })}
                  style={styles.input}
                  placeholder="admission, apply, enroll (comma separated)"
                  required
                />
              </div>
              <div style={{ ...styles.field, maxWidth: "200px" }}>
                <label style={styles.label}>Category</label>
                <input
                  value={form.category}
                  onChange={(e) => setForm({ ...form, category: e.target.value })}
                  style={styles.input}
                  placeholder="e.g. admission"
                />
              </div>
            </div>
            <div style={styles.field}>
              <label style={styles.label}>Bot Reply</label>
              <textarea
                value={form.reply}
                onChange={(e) => setForm({ ...form, reply: e.target.value })}
                style={styles.textarea}
                placeholder="The bot will reply with this text when keywords match..."
                rows={5}
                required
              />
            </div>
            <div style={styles.formActions}>
              <button type="button" onClick={resetForm} style={styles.secondaryBtn}>
                Cancel
              </button>
              <button type="submit" style={styles.primaryBtn}>
                {editingId ? "Save Changes" : "Create Entry"}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Entries list */}
      <div style={styles.entriesContainer}>
        {entries.length === 0 ? (
          <div style={styles.emptyState}>
            <Tag size={40} style={{ color: "#d1d5db" }} />
            <p style={styles.emptyText}>No knowledge entries yet</p>
            <p style={styles.emptyHint}>Add your first entry to teach the bot how to respond</p>
          </div>
        ) : (
          <>
            {entries.map((entry) => (
              <div
                key={entry.id}
                style={{
                  ...styles.entryCard,
                  ...(entry.isActive ? {} : styles.entryDisabled),
                }}
              >
                <div style={styles.entryTop}>
                  <div style={styles.entryLeft}>
                    <span style={styles.categoryBadge}>{entry.category || "general"}</span>
                    {!entry.isActive && <span style={styles.disabledBadge}>Disabled</span>}
                  </div>
                  <div style={styles.entryActions}>
                    <button
                      onClick={() => toggleActive(entry)}
                      style={styles.iconBtn}
                      title={entry.isActive ? "Disable" : "Enable"}
                    >
                      {entry.isActive
                        ? <ToggleRight size={20} style={{ color: "#10b981" }} />
                        : <ToggleLeft size={20} style={{ color: "#94a3b8" }} />
                      }
                    </button>
                    <button onClick={() => handleEdit(entry)} style={styles.iconBtn} title="Edit">
                      <Pencil size={16} style={{ color: "#6366f1" }} />
                    </button>
                    <button onClick={() => handleDelete(entry.id)} style={styles.iconBtn} title="Delete">
                      <Trash2 size={16} style={{ color: "#ef4444" }} />
                    </button>
                  </div>
                </div>

                <div style={styles.keywordsList}>
                  {entry.keywords.map((kw, i) => (
                    <span key={i} style={styles.keywordPill}>{kw}</span>
                  ))}
                </div>

                <p style={styles.replyPreview}>
                  {entry.reply.length > 180 ? entry.reply.substring(0, 180) + "..." : entry.reply}
                </p>
              </div>
            ))}

            {/* Pagination */}
            {totalPages > 1 && (
              <div style={styles.pagination}>
                <button
                  disabled={page <= 1}
                  onClick={() => setPage((p) => p - 1)}
                  style={{
                    ...styles.pageBtn,
                    ...(page <= 1 ? styles.pageBtnDisabled : {}),
                  }}
                >
                  <ChevronLeft size={16} /> Previous
                </button>
                <div style={styles.pageNumbers}>
                  {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
                    <button
                      key={p}
                      onClick={() => setPage(p)}
                      style={{
                        ...styles.pageNum,
                        ...(p === page ? styles.pageNumActive : {}),
                      }}
                    >
                      {p}
                    </button>
                  ))}
                </div>
                <button
                  disabled={page >= totalPages}
                  onClick={() => setPage((p) => p + 1)}
                  style={{
                    ...styles.pageBtn,
                    ...(page >= totalPages ? styles.pageBtnDisabled : {}),
                  }}
                >
                  Next <ChevronRight size={16} />
                </button>
              </div>
            )}
          </>
        )}
      </div>

      <ConfirmModal
        open={!!deleteId}
        title="Delete this entry?"
        message="This knowledge base entry will be permanently removed. The bot will no longer use it for responses."
        confirmText="Delete"
        cancelText="Cancel"
        danger
        onConfirm={confirmDelete}
        onCancel={() => setDeleteId(null)}
      />
    </AdminLayout>
  );
}

const styles = {
  loading: {
    display: "flex", justifyContent: "center", alignItems: "center",
    minHeight: "100vh", fontSize: "1rem", color: "#64748b",
  },
  pageHeader: {
    display: "flex", justifyContent: "space-between", alignItems: "flex-start",
    marginBottom: "1.5rem", flexWrap: "wrap", gap: "1rem",
  },
  pageTitle: {
    fontSize: "1.6rem", fontWeight: "700", color: "#0f172a",
    margin: "0 0 0.25rem", letterSpacing: "-0.02em",
  },
  pageSubtitle: { fontSize: "0.85rem", color: "#64748b", margin: 0 },
  addBtn: {
    display: "flex", alignItems: "center", gap: "0.4rem",
    padding: "0.6rem 1.15rem",
    background: "linear-gradient(135deg, #6366f1, #8b5cf6)",
    color: "#fff", border: "none", borderRadius: "10px",
    cursor: "pointer", fontWeight: "600", fontSize: "0.85rem",
  },
  cancelBtn: {
    display: "flex", alignItems: "center", gap: "0.4rem",
    padding: "0.6rem 1.15rem",
    background: "#fff", color: "#64748b",
    border: "1px solid #e2e8f0", borderRadius: "10px",
    cursor: "pointer", fontWeight: "600", fontSize: "0.85rem",
  },

  // Form
  formCard: {
    background: "#fff", borderRadius: "14px", padding: "1.5rem",
    border: "1px solid #e2e8f0", boxShadow: "0 1px 3px rgba(0,0,0,0.04)",
    marginBottom: "1.5rem",
  },
  formTitle: {
    fontSize: "1rem", fontWeight: "600", color: "#0f172a",
    margin: "0 0 1.25rem",
  },
  form: { display: "flex", flexDirection: "column", gap: "1rem" },
  formRow: { display: "flex", gap: "1rem", flexWrap: "wrap" },
  field: { display: "flex", flexDirection: "column", gap: "0.35rem", flex: 1 },
  label: {
    fontSize: "0.78rem", fontWeight: "600", color: "#475569",
    letterSpacing: "0.01em",
  },
  input: {
    padding: "0.7rem 0.85rem", border: "1.5px solid #e2e8f0",
    borderRadius: "9px", fontSize: "0.875rem", color: "#1e293b",
    outline: "none", background: "#f8fafc", boxSizing: "border-box",
    transition: "border-color 0.15s",
  },
  textarea: {
    padding: "0.7rem 0.85rem", border: "1.5px solid #e2e8f0",
    borderRadius: "9px", fontSize: "0.875rem", color: "#1e293b",
    outline: "none", background: "#f8fafc", boxSizing: "border-box",
    resize: "vertical", fontFamily: "inherit", lineHeight: "1.55",
    transition: "border-color 0.15s",
  },
  formActions: {
    display: "flex", justifyContent: "flex-end", gap: "0.65rem", marginTop: "0.25rem",
  },
  primaryBtn: {
    padding: "0.6rem 1.25rem", background: "#6366f1", color: "#fff",
    border: "none", borderRadius: "9px", cursor: "pointer",
    fontWeight: "600", fontSize: "0.85rem",
  },
  secondaryBtn: {
    padding: "0.6rem 1.25rem", background: "#fff", color: "#64748b",
    border: "1px solid #e2e8f0", borderRadius: "9px", cursor: "pointer",
    fontWeight: "500", fontSize: "0.85rem",
  },

  // Entries
  entriesContainer: { display: "flex", flexDirection: "column", gap: "0.75rem" },
  entryCard: {
    background: "#fff", borderRadius: "14px", padding: "1.2rem 1.4rem",
    border: "1px solid #e2e8f0", boxShadow: "0 1px 3px rgba(0,0,0,0.04)",
    transition: "border-color 0.15s",
  },
  entryDisabled: { opacity: 0.55 },
  entryTop: {
    display: "flex", justifyContent: "space-between", alignItems: "center",
    marginBottom: "0.75rem",
  },
  entryLeft: { display: "flex", alignItems: "center", gap: "0.5rem" },
  categoryBadge: {
    background: "#eef2ff", color: "#4f46e5", padding: "0.2rem 0.65rem",
    borderRadius: "6px", fontSize: "0.7rem", fontWeight: "600",
    textTransform: "uppercase", letterSpacing: "0.03em",
  },
  disabledBadge: {
    background: "#fef2f2", color: "#ef4444", padding: "0.2rem 0.65rem",
    borderRadius: "6px", fontSize: "0.7rem", fontWeight: "600",
  },
  entryActions: { display: "flex", alignItems: "center", gap: "0.25rem" },
  iconBtn: {
    width: "34px", height: "34px",
    display: "flex", alignItems: "center", justifyContent: "center",
    background: "none", border: "none", cursor: "pointer",
    borderRadius: "8px", transition: "background 0.15s",
  },
  keywordsList: {
    display: "flex", flexWrap: "wrap", gap: "0.35rem", marginBottom: "0.65rem",
  },
  keywordPill: {
    background: "#f1f5f9", color: "#475569", padding: "0.22rem 0.6rem",
    borderRadius: "6px", fontSize: "0.78rem", fontWeight: "500",
  },
  replyPreview: {
    color: "#64748b", fontSize: "0.84rem", lineHeight: "1.55",
    margin: 0, whiteSpace: "pre-wrap",
  },

  // Empty
  emptyState: {
    display: "flex", flexDirection: "column", alignItems: "center",
    justifyContent: "center", padding: "4rem 2rem", gap: "0.5rem",
    background: "#fff", borderRadius: "14px", border: "1px solid #e2e8f0",
  },
  emptyText: { fontSize: "1rem", fontWeight: "600", color: "#64748b", margin: 0 },
  emptyHint: { fontSize: "0.85rem", color: "#94a3b8", margin: 0 },

  // Pagination
  pagination: {
    display: "flex", justifyContent: "center", alignItems: "center",
    gap: "0.5rem", marginTop: "1rem", padding: "0.5rem 0",
  },
  pageBtn: {
    display: "flex", alignItems: "center", gap: "0.3rem",
    padding: "0.5rem 0.85rem", background: "#fff",
    border: "1px solid #e2e8f0", borderRadius: "8px",
    cursor: "pointer", fontSize: "0.8rem", fontWeight: "500", color: "#475569",
  },
  pageBtnDisabled: { opacity: 0.35, cursor: "not-allowed" },
  pageNumbers: { display: "flex", gap: "0.25rem" },
  pageNum: {
    width: "34px", height: "34px",
    display: "flex", alignItems: "center", justifyContent: "center",
    background: "#fff", border: "1px solid #e2e8f0", borderRadius: "8px",
    cursor: "pointer", fontSize: "0.8rem", fontWeight: "500", color: "#475569",
  },
  pageNumActive: {
    background: "#6366f1", color: "#fff", borderColor: "#6366f1",
  },
};
