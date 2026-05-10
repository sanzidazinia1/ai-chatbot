import { useRouter } from "next/router";
import { useAuth } from "@/hooks/useAuth";
import Link from "next/link";
import {
  LayoutDashboard, BookOpen, MessageSquare, LogOut,
  ChevronRight, ChevronLeft, Menu, PanelLeftClose, PanelLeftOpen,
} from "lucide-react";
import { useState, useEffect } from "react";

const navItems = [
  { href: "/admin/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/admin/knowledge", label: "Knowledge Base", icon: BookOpen },
  { href: "/admin/conversations", label: "Conversations", icon: MessageSquare },
];

const EXPANDED_W = 260;
const COLLAPSED_W = 72;

export default function AdminLayout({ children }) {
  const router = useRouter();
  const { user, logout } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [collapsed, setCollapsed] = useState(() => {
    if (typeof window !== "undefined") {
      return localStorage.getItem("admin_sidebar") === "collapsed";
    }
    return false;
  });

  // Persist collapse state
  useEffect(() => {
    localStorage.setItem("admin_sidebar", collapsed ? "collapsed" : "expanded");
  }, [collapsed]);

  // Close mobile drawer on route change
  useEffect(() => {
    setMobileOpen(false);
  }, [router.pathname]);

  const sidebarWidth = collapsed ? COLLAPSED_W : EXPANDED_W;

  return (
    <div style={styles.wrapper}>
      {/* Mobile overlay */}
      {mobileOpen && (
        <div style={styles.overlay} onClick={() => setMobileOpen(false)} />
      )}

      {/* Sidebar */}
      <aside
        style={{
          ...styles.sidebar,
          width: `${sidebarWidth}px`,
          ...(mobileOpen ? { transform: "translateX(0)", width: `${EXPANDED_W}px` } : {}),
        }}
      >
        {/* Brand + collapse toggle */}
        <div style={{
          ...styles.brand,
          ...(collapsed && !mobileOpen ? styles.brandCollapsed : {}),
        }}>
          <div
            style={{ ...styles.brandLogo, ...(collapsed && !mobileOpen ? { cursor: "pointer" } : {}) }}
            onClick={collapsed && !mobileOpen ? () => setCollapsed(false) : undefined}
            title={collapsed && !mobileOpen ? "Expand sidebar" : undefined}
          >
            {collapsed && !mobileOpen ? <PanelLeftOpen size={18} color="#fff" /> : "N"}
          </div>
          {(!collapsed || mobileOpen) && (
            <>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={styles.brandName}>NUB Admin</div>
                <div style={styles.brandSub}>Chatbot Management</div>
              </div>
              <button
                onClick={() => setCollapsed((c) => !c)}
                style={styles.collapseBtn}
                title="Collapse sidebar"
              >
                <PanelLeftClose size={16} />
              </button>
            </>
          )}
        </div>

        {/* Navigation */}
        <nav style={styles.nav}>
          {(!collapsed || mobileOpen) && <div style={styles.navLabel}>MENU</div>}
          {navItems.map((item) => {
            const isActive = router.pathname === item.href;
            const Icon = item.icon;
            const isExpanded = !collapsed || mobileOpen;
            return (
              <Link
                key={item.href}
                href={item.href}
                style={{
                  ...styles.navItem,
                  ...(isActive ? styles.navItemActive : {}),
                  ...(isExpanded ? {} : styles.navItemCollapsed),
                }}
                title={!isExpanded ? item.label : undefined}
              >
                <Icon size={18} style={{ flexShrink: 0 }} />
                {isExpanded && (
                  <>
                    <span style={{ flex: 1 }}>{item.label}</span>
                    {isActive && <ChevronRight size={14} style={{ opacity: 0.5 }} />}
                  </>
                )}
              </Link>
            );
          })}
        </nav>

        {/* User section at bottom */}
        <div style={styles.sidebarFooter}>
          {(!collapsed || mobileOpen) ? (
            <>
              <div style={styles.userSection}>
                <div style={styles.userAvatar}>
                  {user?.name?.charAt(0)?.toUpperCase() || "A"}
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={styles.userNameText}>{user?.name || "Admin"}</div>
                  <div style={styles.userRole}>Administrator</div>
                </div>
              </div>
              <button onClick={logout} style={styles.logoutBtn}>
                <LogOut size={16} />
                <span>Logout</span>
              </button>
            </>
          ) : (
            <div style={styles.collapsedFooter}>
              <div style={styles.userAvatarSmall} title={user?.name || "Admin"}>
                {user?.name?.charAt(0)?.toUpperCase() || "A"}
              </div>
              <button onClick={logout} style={styles.logoutBtnSmall} title="Logout">
                <LogOut size={16} />
              </button>
            </div>
          )}
        </div>
      </aside>

      {/* Main content */}
      <div style={{ ...styles.mainArea, marginLeft: `${sidebarWidth}px` }}>
        {/* Top bar (mobile) */}
        <header style={styles.topBar}>
          <button onClick={() => setMobileOpen(true)} style={styles.menuBtn}>
            <Menu size={22} />
          </button>
          <span style={styles.topBarTitle}>NUB Admin</span>
          <div style={{ width: 40 }} />
        </header>

        <main style={styles.content}>
          {children}
        </main>
      </div>

      <style jsx global>{`
        @media (max-width: 768px) {
          .admin-layout-sidebar {
            transform: translateX(-100%) !important;
            width: ${EXPANDED_W}px !important;
          }
          .admin-layout-sidebar.mobile-open {
            transform: translateX(0) !important;
          }
          .admin-layout-main {
            margin-left: 0 !important;
          }
          .admin-layout-topbar {
            display: flex !important;
          }
        }
      `}</style>
    </div>
  );
}

const styles = {
  wrapper: {
    display: "flex",
    minHeight: "100vh",
    background: "#f1f5f9",
  },
  overlay: {
    position: "fixed",
    inset: 0,
    background: "rgba(0,0,0,0.4)",
    zIndex: 40,
  },
  sidebar: {
    position: "fixed",
    top: 0,
    left: 0,
    bottom: 0,
    background: "#0f172a",
    display: "flex",
    flexDirection: "column",
    zIndex: 50,
    transition: "width 0.25s ease, transform 0.25s ease",
    overflowX: "hidden",
    overflowY: "auto",
  },
  brand: {
    display: "flex",
    alignItems: "center",
    gap: "0.75rem",
    padding: "1.5rem 1.1rem 1.25rem",
    borderBottom: "1px solid rgba(255,255,255,0.06)",
    whiteSpace: "nowrap",
    overflow: "hidden",
  },
  brandCollapsed: {
    justifyContent: "center",
    padding: "1.5rem 0.5rem 1.25rem",
  },
  brandLogo: {
    width: "38px",
    height: "38px",
    borderRadius: "10px",
    background: "linear-gradient(135deg, #6366f1, #8b5cf6)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontWeight: "800",
    fontSize: "1.1rem",
    color: "#fff",
    flexShrink: 0,
  },
  brandName: {
    fontSize: "1.05rem",
    fontWeight: "700",
    color: "#f8fafc",
    letterSpacing: "-0.01em",
  },
  brandSub: {
    fontSize: "0.7rem",
    color: "#64748b",
    marginTop: "1px",
  },
  nav: {
    flex: 1,
    padding: "1rem 0.65rem",
    display: "flex",
    flexDirection: "column",
    gap: "2px",
  },
  navLabel: {
    fontSize: "0.65rem",
    fontWeight: "600",
    color: "#475569",
    letterSpacing: "0.08em",
    padding: "0 0.75rem",
    marginBottom: "0.5rem",
    whiteSpace: "nowrap",
  },
  navItem: {
    display: "flex",
    alignItems: "center",
    gap: "0.7rem",
    padding: "0.65rem 0.75rem",
    borderRadius: "8px",
    color: "#94a3b8",
    textDecoration: "none",
    fontSize: "0.875rem",
    fontWeight: "500",
    transition: "all 0.15s ease",
    whiteSpace: "nowrap",
    overflow: "hidden",
  },
  navItemActive: {
    background: "rgba(99, 102, 241, 0.15)",
    color: "#a5b4fc",
  },
  navItemCollapsed: {
    justifyContent: "center",
    padding: "0.7rem",
  },

  // Collapse toggle
  collapseBtn: {
    width: "30px",
    height: "30px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    background: "rgba(255,255,255,0.06)",
    border: "1px solid rgba(255,255,255,0.08)",
    borderRadius: "7px",
    color: "#64748b",
    cursor: "pointer",
    flexShrink: 0,
    transition: "all 0.15s ease",
  },

  // Footer
  sidebarFooter: {
    padding: "0.85rem 0.65rem",
    borderTop: "1px solid rgba(255,255,255,0.06)",
    display: "flex",
    flexDirection: "column",
    gap: "0.65rem",
  },
  userSection: {
    display: "flex",
    alignItems: "center",
    gap: "0.65rem",
    overflow: "hidden",
  },
  userAvatar: {
    width: "34px",
    height: "34px",
    borderRadius: "8px",
    background: "linear-gradient(135deg, #6366f1, #8b5cf6)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontWeight: "700",
    fontSize: "0.85rem",
    color: "#fff",
    flexShrink: 0,
  },
  userNameText: {
    fontSize: "0.85rem",
    fontWeight: "600",
    color: "#e2e8f0",
    whiteSpace: "nowrap",
    overflow: "hidden",
    textOverflow: "ellipsis",
  },
  userRole: {
    fontSize: "0.7rem",
    color: "#64748b",
  },
  logoutBtn: {
    display: "flex",
    alignItems: "center",
    gap: "0.5rem",
    padding: "0.55rem 0.75rem",
    background: "rgba(239, 68, 68, 0.1)",
    border: "1px solid rgba(239, 68, 68, 0.2)",
    borderRadius: "8px",
    color: "#f87171",
    cursor: "pointer",
    fontSize: "0.8rem",
    fontWeight: "500",
    transition: "all 0.15s ease",
    whiteSpace: "nowrap",
  },

  // Collapsed footer
  collapsedFooter: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: "0.6rem",
  },
  userAvatarSmall: {
    width: "36px",
    height: "36px",
    borderRadius: "8px",
    background: "linear-gradient(135deg, #6366f1, #8b5cf6)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontWeight: "700",
    fontSize: "0.9rem",
    color: "#fff",
  },
  logoutBtnSmall: {
    width: "36px",
    height: "36px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    background: "rgba(239, 68, 68, 0.1)",
    border: "1px solid rgba(239, 68, 68, 0.2)",
    borderRadius: "8px",
    color: "#f87171",
    cursor: "pointer",
    transition: "all 0.15s ease",
  },

  // Main area
  mainArea: {
    flex: 1,
    minHeight: "100vh",
    display: "flex",
    flexDirection: "column",
    transition: "margin-left 0.25s ease",
  },
  topBar: {
    display: "none",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "0.75rem 1rem",
    background: "#fff",
    borderBottom: "1px solid #e2e8f0",
    position: "sticky",
    top: 0,
    zIndex: 30,
  },
  menuBtn: {
    width: "40px",
    height: "40px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    background: "none",
    border: "1px solid #e2e8f0",
    borderRadius: "8px",
    cursor: "pointer",
    color: "#334155",
  },
  topBarTitle: {
    fontSize: "1rem",
    fontWeight: "700",
    color: "#0f172a",
  },
  content: {
    flex: 1,
    padding: "2rem",
    maxWidth: "1200px",
    width: "100%",
    margin: "0 auto",
    boxSizing: "border-box",
  },
};
