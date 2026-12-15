import {
  LayoutDashboard,
  ShoppingBag,
  Users,
  ChartNoAxesCombined,
  Package,
  Settings,
  HelpCircle,
  LogOut,
  Sparkles,
  X,
} from "lucide-react";

const menuItems = [
  { label: "Dashboard", icon: LayoutDashboard },
  { label: "Orders", icon: ShoppingBag },
  { label: "Customers", icon: Users },
  { label: "Analytics", icon: ChartNoAxesCombined },
  { label: "Products", icon: Package },
];

export default function Sidebar({
  activePage,
  setActivePage,
  mobileOpen,
  setMobileOpen,
}) {
  return (
    <>
      {mobileOpen && (
        <div
          className="sidebar-overlay"
          onClick={() => setMobileOpen(false)}
        />
      )}

      <aside className={`sidebar ${mobileOpen ? "sidebar-open" : ""}`}>
        <div className="brand">
          <div className="brand-icon">
            <Sparkles size={23} />
          </div>
          <div>
            <h2>NEXORA</h2>
            <span>MANAGEMENT SUITE</span>
          </div>
          <button
            className="mobile-close"
            onClick={() => setMobileOpen(false)}
            aria-label="Close menu"
          >
            <X size={21} />
          </button>
        </div>

        <div className="workspace">
          <span className="workspace-dot" />
          <div>
            <strong>Workspace</strong>
            <small>Premium Account</small>
          </div>
        </div>

        <p className="menu-heading">MAIN MENU</p>

        <nav className="sidebar-nav">
          {menuItems.map((item) => {
            const Icon = item.icon;

            return (
              <button
                key={item.label}
                className={`nav-item ${
                  activePage === item.label ? "active" : ""
                }`}
                onClick={() => {
                  setActivePage(item.label);
                  setMobileOpen(false);
                }}
              >
                <Icon size={19} />
                <span>{item.label}</span>
                {item.label === "Orders" && (
                  <span className="nav-count">20</span>
                )}
              </button>
            );
          })}
        </nav>

        <p className="menu-heading secondary-heading">PREFERENCES</p>

        <nav className="sidebar-nav">
          <button
            className={`nav-item ${
              activePage === "Settings" ? "active" : ""
            }`}
            onClick={() => setActivePage("Settings")}
          >
            <Settings size={19} />
            <span>Settings</span>
          </button>

          <button
            className={`nav-item ${
              activePage === "Help Center" ? "active" : ""
            }`}
            onClick={() => setActivePage("Help Center")}
          >
            <HelpCircle size={19} />
            <span>Help Center</span>
          </button>
        </nav>

        <div className="sidebar-bottom">
          <div className="upgrade-card">
            <div className="upgrade-icon">
              <Sparkles size={18} />
            </div>
            <strong>Unlock more insights</strong>
            <p>Explore advanced business analytics.</p>
            <button onClick={() => alert("You're already using NEXORA!")}>
              Explore Premium
            </button>
          </div>

          <div className="profile">
            <div className="profile-avatar">AM</div>
            <div className="profile-info">
              <strong>Annayasha Mandal</strong>
              <small>Administrator</small>
            </div>
            <button
              className="logout-button"
              title="Log out"
              onClick={() => alert("You are currently logged in.")}
            >
              <LogOut size={17} />
            </button>
          </div>
        </div>
      </aside>
    </>
  );
}