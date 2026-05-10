import { useState, useEffect } from "react";
import { useRouter } from "next/router";
import { useAuth } from "@/hooks/useAuth";
import AdminLayout from "@/components/admin/AdminLayout";
import ConfirmModal from "@/components/admin/ConfirmModal";
import { useToast } from "@/components/admin/Toast";
import Link from "next/link";
import { MessageSquare, BookOpen, TrendingUp, ArrowRight, Clock, Power } from "lucide-react";

export default function AdminDashboard() {
  const router = useRouter();
  const { user, loading, isAuthenticated, authFetch } = useAuth();
  const toast = useToast();
  const [stats, setStats] = useState({ conversations: 0, knowledge: 0 });
  const [recentConvos, setRecentConvos] = useState([]);
  const [botEnabled, setBotEnabled] = useState(true);
  const [toggling, setToggling] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  useEffect(() => {
    if (!loading && !isAuthenticated) router.push("/admin/login");
  }, [loading, isAuthenticated, router]);

  useEffect(() => {
    if (!isAuthenticated) return;

    async function loadStats() {
      try {
        const [convRes, knowledgeRes, statusRes] = await Promise.all([
          authFetch("/api/admin/conversations?limit=5"),
          authFetch("/api/admin/knowledge?limit=1"),
          authFetch("/api/admin/bot-status"),
        ]);
        const convData = await convRes.json();
        const knowledgeData = await knowledgeRes.json();
        const statusData = await statusRes.json();

        setStats({
          conversations: convData.total || 0,
          knowledge: knowledgeData.total || knowledgeData.length || 0,
        });
        setRecentConvos(convData.conversations || []);
        setBotEnabled(statusData.enabled !== false);
      } catch {
        // ignore
      }
    }
    loadStats();
  }, [isAuthenticated, authFetch]);

  const handleToggleClick = () => {
    if (botEnabled) {
      setShowConfirm(true);
    } else {
      doToggle(true);
    }
  };

  const doToggle = async (newState) => {
    setShowConfirm(false);
    setToggling(true);
    try {
      const res = await authFetch("/api/admin/bot-status", {
        method: "PUT",
        body: JSON.stringify({ enabled: newState }),
      });
      if (res.ok) {
        const data = await res.json();
        setBotEnabled(data.enabled);
        toast?.success(data.enabled ? "Bot is now online" : "Bot has been turned off");
      } else {
        toast?.error("Failed to update bot status");
      }
    } catch {
      toast?.error("Something went wrong");
    } finally {
      setToggling(false);
    }
  };

  if (loading || !isAuthenticated) {
    return <div style={styles.loading}>Loading...</div>;
  }

  return (
    <AdminLayout>
      {/* Page header */}
      <div style={styles.pageHeader}>
        <div>
          <h1 style={styles.pageTitle}>Dashboard</h1>
          <p style={styles.pageSubtitle}>
            Welcome back, <span style={{ fontWeight: 600, color: "#334155" }}>{user?.name}</span>
          </p>
        </div>
        <div style={styles.dateBadge}>
          <Clock size={14} />
          {new Date().toLocaleDateString("en-US", { weekday: "long", month: "short", day: "numeric" })}
        </div>
      </div>

      {/* Stats grid */}
      <div style={styles.statsGrid}>
        <div style={styles.statCard}>
          <div style={{ ...styles.statIconWrap, background: "rgba(99, 102, 241, 0.1)" }}>
            <MessageSquare size={22} style={{ color: "#6366f1" }} />
          </div>
          <div>
            <div style={styles.statValue}>{stats.conversations}</div>
            <div style={styles.statLabel}>Total Conversations</div>
          </div>
        </div>

        <div style={styles.statCard}>
          <div style={{ ...styles.statIconWrap, background: "rgba(16, 185, 129, 0.1)" }}>
            <BookOpen size={22} style={{ color: "#10b981" }} />
          </div>
          <div>
            <div style={styles.statValue}>{stats.knowledge}</div>
            <div style={styles.statLabel}>Knowledge Entries</div>
          </div>
        </div>

        {/* Bot status card with toggle */}
        <div style={styles.statCard}>
          <div style={{
            ...styles.statIconWrap,
            background: botEnabled ? "rgba(16, 185, 129, 0.1)" : "rgba(239, 68, 68, 0.1)",
          }}>
            <Power size={22} style={{ color: botEnabled ? "#10b981" : "#ef4444" }} />
          </div>
          <div style={{ flex: 1 }}>
            <div style={styles.statusRow}>
              <span style={{
                ...styles.statusDot,
                background: botEnabled ? "#10b981" : "#ef4444",
                boxShadow: botEnabled
                  ? "0 0 6px rgba(16, 185, 129, 0.5)"
                  : "0 0 6px rgba(239, 68, 68, 0.5)",
              }} />
              <span style={styles.statValue}>{botEnabled ? "Online" : "Offline"}</span>
            </div>
            <div style={styles.statLabel}>Bot Status</div>
          </div>
          <button
            onClick={handleToggleClick}
            disabled={toggling}
            style={{
              ...styles.toggleBtn,
              ...(botEnabled ? styles.toggleBtnOn : styles.toggleBtnOff),
              ...(toggling ? { opacity: 0.6, cursor: "not-allowed" } : {}),
            }}
          >
            <div style={{
              ...styles.toggleKnob,
              ...(botEnabled ? styles.toggleKnobOn : styles.toggleKnobOff),
            }} />
          </button>
        </div>
      </div>

      {/* Content grid */}
      <div style={styles.contentGrid}>
        {/* Recent conversations */}
        <div style={styles.card}>
          <div style={styles.cardHeader}>
            <h2 style={styles.cardTitle}>Recent Conversations</h2>
            <Link href="/admin/conversations" style={styles.viewAll}>
              View all <ArrowRight size={14} />
            </Link>
          </div>
          <div style={styles.cardBody}>
            {recentConvos.length === 0 ? (
              <div style={styles.emptyState}>
                <MessageSquare size={32} style={{ color: "#d1d5db" }} />
                <p style={styles.emptyText}>No conversations yet</p>
              </div>
            ) : (
              <div style={styles.convoList}>
                {recentConvos.map((c) => (
                  <div key={c.id} style={styles.convoItem}>
                    <div style={styles.convoAvatar}>
                      {(c.userName || "A").charAt(0).toUpperCase()}
                    </div>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={styles.convoName}>{c.userName || "Anonymous"}</div>
                      <div style={styles.convoMeta}>{c.userEmail || "No email"}</div>
                    </div>
                    <div style={styles.convoRight}>
                      <span style={styles.msgBadge}>{c.messageCount} msgs</span>
                      <span style={styles.convoTime}>
                        {c.lastMessageAt
                          ? new Date(c.lastMessageAt).toLocaleString("en-US", { month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" })
                          : ""}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Quick actions */}
        <div style={styles.card}>
          <div style={styles.cardHeader}>
            <h2 style={styles.cardTitle}>Quick Actions</h2>
          </div>
          <div style={styles.cardBody}>
            <div style={styles.actionList}>
              <Link href="/admin/knowledge" style={styles.actionItem}>
                <div style={{ ...styles.actionIcon, background: "linear-gradient(135deg, #6366f1, #8b5cf6)" }}>
                  <BookOpen size={18} color="#fff" />
                </div>
                <div>
                  <div style={styles.actionLabel}>Manage Knowledge Base</div>
                  <div style={styles.actionDesc}>Add, edit, or remove bot responses</div>
                </div>
                <ArrowRight size={16} style={{ color: "#94a3b8", flexShrink: 0 }} />
              </Link>

              <Link href="/admin/conversations" style={styles.actionItem}>
                <div style={{ ...styles.actionIcon, background: "linear-gradient(135deg, #10b981, #059669)" }}>
                  <MessageSquare size={18} color="#fff" />
                </div>
                <div>
                  <div style={styles.actionLabel}>View Conversations</div>
                  <div style={styles.actionDesc}>Browse and search chat sessions</div>
                </div>
                <ArrowRight size={16} style={{ color: "#94a3b8", flexShrink: 0 }} />
              </Link>
            </div>
          </div>
        </div>
      </div>

      <ConfirmModal
        open={showConfirm}
        title="Turn off the bot?"
        message="The chatbot will be hidden from the website. Users won't be able to start new conversations until you turn it back on."
        confirmText="Turn Off"
        cancelText="Keep Online"
        danger
        onConfirm={() => doToggle(false)}
        onCancel={() => setShowConfirm(false)}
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
    marginBottom: "1.75rem", flexWrap: "wrap", gap: "1rem",
  },
  pageTitle: {
    fontSize: "1.6rem", fontWeight: "700", color: "#0f172a",
    margin: "0 0 0.25rem", letterSpacing: "-0.02em",
  },
  pageSubtitle: { fontSize: "0.9rem", color: "#64748b", margin: 0 },
  dateBadge: {
    display: "flex", alignItems: "center", gap: "0.4rem",
    background: "#fff", border: "1px solid #e2e8f0", borderRadius: "8px",
    padding: "0.5rem 0.85rem", fontSize: "0.8rem", color: "#64748b", fontWeight: "500",
  },

  // Stats
  statsGrid: {
    display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
    gap: "1rem", marginBottom: "1.75rem",
  },
  statCard: {
    display: "flex", alignItems: "center", gap: "1rem",
    background: "#fff", borderRadius: "14px", padding: "1.25rem 1.5rem",
    border: "1px solid #e2e8f0",
    boxShadow: "0 1px 3px rgba(0,0,0,0.04)",
  },
  statIconWrap: {
    width: "48px", height: "48px", borderRadius: "12px",
    display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0,
  },
  statValue: {
    fontSize: "1.5rem", fontWeight: "700", color: "#0f172a",
    lineHeight: 1.2, letterSpacing: "-0.02em",
  },
  statLabel: { fontSize: "0.8rem", color: "#64748b", marginTop: "0.1rem" },
  statusRow: { display: "flex", alignItems: "center", gap: "0.45rem" },
  statusDot: {
    width: "9px", height: "9px", borderRadius: "50%",
  },

  // Toggle switch
  toggleBtn: {
    width: "48px", height: "26px", borderRadius: "13px",
    border: "none", cursor: "pointer", padding: "3px",
    position: "relative", flexShrink: 0,
    transition: "background 0.25s ease",
  },
  toggleBtnOn: { background: "#10b981" },
  toggleBtnOff: { background: "#d1d5db" },
  toggleKnob: {
    width: "20px", height: "20px", borderRadius: "50%",
    background: "#fff",
    boxShadow: "0 1px 3px rgba(0,0,0,0.2)",
    transition: "transform 0.25s ease",
  },
  toggleKnobOn: { transform: "translateX(22px)" },
  toggleKnobOff: { transform: "translateX(0)" },

  // Content grid
  contentGrid: {
    display: "grid", gridTemplateColumns: "1.2fr 1fr",
    gap: "1.25rem",
  },
  card: {
    background: "#fff", borderRadius: "14px",
    border: "1px solid #e2e8f0",
    boxShadow: "0 1px 3px rgba(0,0,0,0.04)",
    overflow: "hidden",
  },
  cardHeader: {
    display: "flex", justifyContent: "space-between", alignItems: "center",
    padding: "1.1rem 1.5rem",
    borderBottom: "1px solid #f1f5f9",
  },
  cardTitle: {
    fontSize: "0.95rem", fontWeight: "600", color: "#0f172a", margin: 0,
  },
  viewAll: {
    display: "flex", alignItems: "center", gap: "0.3rem",
    fontSize: "0.8rem", color: "#6366f1", textDecoration: "none", fontWeight: "500",
  },
  cardBody: { padding: "0.5rem 0" },

  // Recent conversations
  convoList: { display: "flex", flexDirection: "column" },
  convoItem: {
    display: "flex", alignItems: "center", gap: "0.85rem",
    padding: "0.85rem 1.5rem",
    borderBottom: "1px solid #f8fafc",
  },
  convoAvatar: {
    width: "36px", height: "36px", borderRadius: "50%",
    background: "linear-gradient(135deg, #e0e7ff, #c7d2fe)",
    display: "flex", alignItems: "center", justifyContent: "center",
    fontWeight: "700", fontSize: "0.8rem", color: "#4338ca", flexShrink: 0,
  },
  convoName: {
    fontSize: "0.85rem", fontWeight: "600", color: "#1e293b",
    whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis",
  },
  convoMeta: {
    fontSize: "0.75rem", color: "#94a3b8",
    whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis",
  },
  convoRight: {
    display: "flex", flexDirection: "column", alignItems: "flex-end", gap: "0.2rem", flexShrink: 0,
  },
  msgBadge: {
    background: "#eef2ff", color: "#6366f1", padding: "0.15rem 0.5rem",
    borderRadius: "10px", fontSize: "0.68rem", fontWeight: "600",
  },
  convoTime: { fontSize: "0.68rem", color: "#94a3b8" },

  emptyState: {
    display: "flex", flexDirection: "column", alignItems: "center",
    justifyContent: "center", padding: "2.5rem 1rem", gap: "0.5rem",
  },
  emptyText: { fontSize: "0.85rem", color: "#94a3b8", margin: 0 },

  // Quick actions
  actionList: { display: "flex", flexDirection: "column" },
  actionItem: {
    display: "flex", alignItems: "center", gap: "1rem",
    padding: "1rem 1.5rem", textDecoration: "none",
    borderBottom: "1px solid #f8fafc",
    transition: "background 0.15s",
  },
  actionIcon: {
    width: "42px", height: "42px", borderRadius: "10px",
    display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0,
  },
  actionLabel: {
    fontSize: "0.875rem", fontWeight: "600", color: "#1e293b", marginBottom: "0.15rem",
  },
  actionDesc: { fontSize: "0.75rem", color: "#94a3b8" },
};
