import { useState, useEffect, useCallback, useRef } from "react";
import { useRouter } from "next/router";
import { useAuth } from "@/hooks/useAuth";
import AdminLayout from "@/components/admin/AdminLayout";
import { Search, Mail, Phone, MessageSquare, X, ChevronLeft, ChevronRight } from "lucide-react";

export default function AdminConversations() {
  const router = useRouter();
  const { user, loading, isAuthenticated, authFetch } = useAuth();
  const [conversations, setConversations] = useState([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [selectedConvo, setSelectedConvo] = useState(null);
  const [messages, setMessages] = useState([]);
  const [search, setSearch] = useState("");
  const [searchInput, setSearchInput] = useState("");
  const messagesEndRef = useRef(null);
  const limit = 15;

  const loadConversations = useCallback(async () => {
    const params = new URLSearchParams({ page, limit });
    if (search) params.set("search", search);
    const res = await authFetch(`/api/admin/conversations?${params}`);
    if (res.ok) {
      const data = await res.json();
      setConversations(data.conversations);
      setTotal(data.total);
      setTotalPages(data.totalPages);
    }
  }, [authFetch, page, search]);

  useEffect(() => {
    if (!loading && !isAuthenticated) router.push("/admin/login");
  }, [loading, isAuthenticated, router]);

  useEffect(() => {
    if (isAuthenticated) loadConversations();
  }, [isAuthenticated, loadConversations]);

  const viewConversation = async (id) => {
    const res = await authFetch(`/api/admin/conversations/${id}`);
    if (res.ok) {
      const data = await res.json();
      setSelectedConvo(data.conversation);
      setMessages(data.messages);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    setPage(1);
    setSearch(searchInput.trim());
  };

  const clearSearch = () => {
    setSearchInput("");
    setSearch("");
    setPage(1);
  };

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  if (loading || !isAuthenticated) {
    return <div style={styles.loading}>Loading...</div>;
  }

  return (
    <AdminLayout>
      {/* Page header */}
      <div style={styles.pageHeader}>
        <div>
          <h1 style={styles.pageTitle}>Conversations</h1>
          <p style={styles.pageSubtitle}>{total} total sessions</p>
        </div>

        <form onSubmit={handleSearch} style={styles.searchForm}>
          <div style={styles.searchWrap}>
            <Search size={16} style={{ color: "#94a3b8", flexShrink: 0 }} />
            <input
              type="text"
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              placeholder="Search name, email, phone..."
              style={styles.searchInput}
            />
            {search && (
              <button type="button" onClick={clearSearch} style={styles.clearBtn}>
                <X size={14} />
              </button>
            )}
          </div>
          <button type="submit" style={styles.searchBtn}>Search</button>
        </form>
      </div>

      {/* Layout */}
      <div style={styles.layout}>
        {/* Conversation list */}
        <div style={styles.listPanel}>
          {conversations.length === 0 ? (
            <div style={styles.emptyState}>
              <MessageSquare size={36} style={{ color: "#d1d5db" }} />
              <p style={styles.emptyText}>
                {search ? `No results for "${search}"` : "No conversations yet"}
              </p>
            </div>
          ) : (
            <>
              <div style={styles.listScroll}>
                {conversations.map((convo) => (
                  <div
                    key={convo.id}
                    onClick={() => viewConversation(convo.id)}
                    style={{
                      ...styles.convoCard,
                      ...(selectedConvo?.id === convo.id ? styles.convoCardActive : {}),
                    }}
                  >
                    <div style={styles.convoRow}>
                      <div style={styles.convoAvatar}>
                        {(convo.userName || "A").charAt(0).toUpperCase()}
                      </div>
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <div style={styles.convoName}>
                          {convo.userName || "Anonymous"}
                        </div>
                        <div style={styles.convoEmail}>
                          {convo.userEmail || convo.userMobile || "No contact info"}
                        </div>
                      </div>
                      <div style={styles.convoMeta}>
                        <span style={styles.msgBadge}>{convo.messageCount}</span>
                        <span style={styles.convoTime}>
                          {(convo.lastMessageAt || convo.startedAt)
                            ? new Date(convo.lastMessageAt || convo.startedAt).toLocaleString("en-US", { month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" })
                            : ""}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Pagination */}
              {totalPages > 1 && (
                <div style={styles.listPagination}>
                  <button
                    disabled={page <= 1}
                    onClick={() => setPage((p) => p - 1)}
                    style={{ ...styles.pageArrow, ...(page <= 1 ? styles.pageArrowDisabled : {}) }}
                  >
                    <ChevronLeft size={16} />
                  </button>
                  <span style={styles.pageInfo}>
                    {page} / {totalPages}
                  </span>
                  <button
                    disabled={page >= totalPages}
                    onClick={() => setPage((p) => p + 1)}
                    style={{ ...styles.pageArrow, ...(page >= totalPages ? styles.pageArrowDisabled : {}) }}
                  >
                    <ChevronRight size={16} />
                  </button>
                </div>
              )}
            </>
          )}
        </div>

        {/* Chat detail */}
        <div style={styles.detailPanel}>
          {!selectedConvo ? (
            <div style={styles.detailEmpty}>
              <div style={styles.detailEmptyIcon}>
                <MessageSquare size={32} style={{ color: "#cbd5e1" }} />
              </div>
              <p style={styles.detailEmptyText}>Select a conversation</p>
              <p style={styles.detailEmptyHint}>Choose from the list to view the full chat</p>
            </div>
          ) : (
            <>
              {/* User info header */}
              <div style={styles.detailHeader}>
                <div style={styles.detailUser}>
                  <div style={styles.detailAvatar}>
                    {(selectedConvo.userName || "A").charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <div style={styles.detailName}>
                      {selectedConvo.userName || "Anonymous"}
                    </div>
                    <div style={styles.detailContact}>
                      {selectedConvo.userEmail && (
                        <span style={styles.contactChip}>
                          <Mail size={12} /> {selectedConvo.userEmail}
                        </span>
                      )}
                      {selectedConvo.userMobile && (
                        <span style={styles.contactChip}>
                          <Phone size={12} /> {selectedConvo.userMobile}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
                <span style={styles.detailDate}>
                  {new Date(selectedConvo.startedAt).toLocaleString("en-US", {
                    month: "short", day: "numeric", year: "numeric",
                    hour: "2-digit", minute: "2-digit",
                  })}
                </span>
              </div>

              {/* Chat messages */}
              <div style={styles.chatArea}>
                {messages.map((msg) => (
                  <div
                    key={msg.id}
                    style={{
                      ...styles.msgRow,
                      justifyContent: msg.sender === "user" ? "flex-end" : "flex-start",
                    }}
                  >
                    <div
                      style={{
                        ...styles.msgBubble,
                        ...(msg.sender === "user" ? styles.userBubble : styles.botBubble),
                      }}
                    >
                      <div style={styles.bubbleTop}>
                        <span style={styles.bubbleSender}>
                          {msg.sender === "user" ? (selectedConvo.userName || "User") : "NUB Bot"}
                        </span>
                        {msg.source && (
                          <span style={styles.sourceTag}>{msg.source}</span>
                        )}
                        <span style={styles.bubbleTime}>
                          {new Date(msg.createdAt).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                        </span>
                      </div>
                      <p style={styles.msgText}>{msg.text}</p>
                    </div>
                  </div>
                ))}
                <div ref={messagesEndRef} />
              </div>
            </>
          )}
        </div>
      </div>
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

  // Search
  searchForm: { display: "flex", gap: "0.5rem", alignItems: "center" },
  searchWrap: {
    display: "flex", alignItems: "center", gap: "0.5rem",
    background: "#fff", border: "1.5px solid #e2e8f0", borderRadius: "10px",
    padding: "0.5rem 0.85rem", minWidth: "260px",
    transition: "border-color 0.15s",
  },
  searchInput: {
    border: "none", outline: "none", fontSize: "0.85rem", flex: 1,
    background: "transparent", color: "#1e293b",
  },
  clearBtn: {
    background: "none", border: "none", color: "#94a3b8", cursor: "pointer",
    display: "flex", alignItems: "center", padding: "2px",
  },
  searchBtn: {
    padding: "0.55rem 1rem", background: "#6366f1", color: "#fff",
    border: "none", borderRadius: "10px", cursor: "pointer",
    fontSize: "0.85rem", fontWeight: "600",
  },

  // Layout
  layout: {
    display: "grid", gridTemplateColumns: "360px 1fr",
    gap: "1.25rem", alignItems: "start",
  },

  // List panel
  listPanel: {
    background: "#fff", borderRadius: "14px",
    border: "1px solid #e2e8f0", boxShadow: "0 1px 3px rgba(0,0,0,0.04)",
    overflow: "hidden", display: "flex", flexDirection: "column",
    maxHeight: "calc(100vh - 200px)",
  },
  listScroll: {
    flex: 1, overflowY: "auto",
  },
  convoCard: {
    padding: "0.85rem 1.15rem", cursor: "pointer",
    borderBottom: "1px solid #f1f5f9",
    borderLeft: "3px solid transparent",
    transition: "all 0.12s ease",
  },
  convoCardActive: {
    background: "#f8fafc",
    borderLeftColor: "#6366f1",
  },
  convoRow: {
    display: "flex", alignItems: "center", gap: "0.75rem",
  },
  convoAvatar: {
    width: "38px", height: "38px", borderRadius: "50%",
    background: "linear-gradient(135deg, #e0e7ff, #c7d2fe)",
    display: "flex", alignItems: "center", justifyContent: "center",
    fontWeight: "700", fontSize: "0.85rem", color: "#4338ca", flexShrink: 0,
  },
  convoName: {
    fontSize: "0.85rem", fontWeight: "600", color: "#1e293b",
    whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis",
  },
  convoEmail: {
    fontSize: "0.73rem", color: "#94a3b8", marginTop: "1px",
    whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis",
  },
  convoMeta: {
    display: "flex", flexDirection: "column", alignItems: "flex-end",
    gap: "0.2rem", flexShrink: 0,
  },
  msgBadge: {
    background: "#eef2ff", color: "#6366f1",
    width: "26px", height: "26px", borderRadius: "50%",
    display: "flex", alignItems: "center", justifyContent: "center",
    fontSize: "0.68rem", fontWeight: "700",
  },
  convoTime: { fontSize: "0.65rem", color: "#94a3b8" },

  // List pagination
  listPagination: {
    display: "flex", alignItems: "center", justifyContent: "center",
    gap: "0.75rem", padding: "0.75rem",
    borderTop: "1px solid #f1f5f9",
  },
  pageArrow: {
    width: "32px", height: "32px",
    display: "flex", alignItems: "center", justifyContent: "center",
    background: "#f8fafc", border: "1px solid #e2e8f0", borderRadius: "8px",
    cursor: "pointer", color: "#475569",
  },
  pageArrowDisabled: { opacity: 0.3, cursor: "not-allowed" },
  pageInfo: { fontSize: "0.8rem", color: "#64748b", fontWeight: "500" },

  // Empty states
  emptyState: {
    display: "flex", flexDirection: "column", alignItems: "center",
    justifyContent: "center", padding: "3rem 1rem", gap: "0.5rem",
  },
  emptyText: { fontSize: "0.9rem", color: "#94a3b8", margin: 0 },

  // Detail panel
  detailPanel: {
    background: "#fff", borderRadius: "14px",
    border: "1px solid #e2e8f0", boxShadow: "0 1px 3px rgba(0,0,0,0.04)",
    minHeight: "500px", display: "flex", flexDirection: "column",
    maxHeight: "calc(100vh - 200px)",
  },
  detailEmpty: {
    flex: 1, display: "flex", flexDirection: "column",
    justifyContent: "center", alignItems: "center", gap: "0.5rem",
  },
  detailEmptyIcon: {
    width: "64px", height: "64px", borderRadius: "50%",
    background: "#f1f5f9", display: "flex",
    alignItems: "center", justifyContent: "center", marginBottom: "0.5rem",
  },
  detailEmptyText: {
    fontSize: "1rem", fontWeight: "600", color: "#64748b", margin: 0,
  },
  detailEmptyHint: {
    fontSize: "0.85rem", color: "#94a3b8", margin: 0,
  },

  // Detail header
  detailHeader: {
    display: "flex", justifyContent: "space-between", alignItems: "flex-start",
    padding: "1.15rem 1.5rem", borderBottom: "1px solid #f1f5f9",
    flexShrink: 0,
  },
  detailUser: { display: "flex", alignItems: "center", gap: "0.85rem" },
  detailAvatar: {
    width: "42px", height: "42px", borderRadius: "50%",
    background: "linear-gradient(135deg, #6366f1, #8b5cf6)",
    display: "flex", alignItems: "center", justifyContent: "center",
    fontWeight: "700", fontSize: "1rem", color: "#fff", flexShrink: 0,
  },
  detailName: {
    fontSize: "1rem", fontWeight: "700", color: "#0f172a", marginBottom: "0.2rem",
  },
  detailContact: { display: "flex", gap: "0.75rem", flexWrap: "wrap" },
  contactChip: {
    display: "flex", alignItems: "center", gap: "0.3rem",
    fontSize: "0.75rem", color: "#6366f1", fontWeight: "500",
  },
  detailDate: { fontSize: "0.78rem", color: "#94a3b8", flexShrink: 0 },

  // Chat area
  chatArea: {
    flex: 1, padding: "1.25rem 1.5rem", overflowY: "auto",
    display: "flex", flexDirection: "column", gap: "0.6rem",
  },
  msgRow: { display: "flex" },
  msgBubble: {
    maxWidth: "75%", padding: "0.7rem 1rem", borderRadius: "14px",
  },
  userBubble: {
    background: "linear-gradient(135deg, #6366f1, #818cf8)",
    borderBottomRightRadius: "4px",
    color: "#fff",
  },
  botBubble: {
    background: "#f1f5f9",
    borderBottomLeftRadius: "4px",
    color: "#1e293b",
  },
  bubbleTop: {
    display: "flex", gap: "0.4rem", alignItems: "center", marginBottom: "0.3rem",
  },
  bubbleSender: { fontWeight: "600", fontSize: "0.72rem", color: "inherit" },
  sourceTag: {
    background: "rgba(0,0,0,0.08)", padding: "0.08rem 0.35rem", borderRadius: "4px",
    fontSize: "0.62rem", fontWeight: "500",
  },
  bubbleTime: { fontSize: "0.62rem", opacity: 0.65, marginLeft: "auto" },
  msgText: {
    fontSize: "0.85rem", lineHeight: "1.55", whiteSpace: "pre-wrap", margin: 0,
  },
};
