import {
  LayoutDashboard,
  Building2,
  Users,
  Clock,
  LogOut,
} from "lucide-react";
import AmsLogo from "../components/AmsLogo";

const NAV_ICONS = {
  dashboard: LayoutDashboard,
  profile: Building2,
  students: Users,
  attendance: Clock,
};

export const COMPANY_NAV = [
  { key: "dashboard", label: "Dashboard" },
  { key: "profile", label: "Company Profile" },
  { key: "students", label: "Assigned Students" },
  { key: "attendance", label: "Attendance" },
];

export default function CompanySidebar({ active, onSelect, onLogout }) {
  return (
    <aside className="ams-side">
      <div className="ams-side-brand">
        <AmsLogo variant="dark" className="ams-side-logo" />
      </div>

      <nav className="ams-side-nav" aria-label="Main navigation">
        <p className="ams-side-label">Menu</p>
        {COMPANY_NAV.map((item) => {
          const isActive = active === item.key;
          const Icon = NAV_ICONS[item.key] || LayoutDashboard;
          return (
            <button
              key={item.key}
              type="button"
              onClick={() => onSelect(item.key)}
              aria-current={isActive ? "page" : undefined}
              title={item.label}
              className={`ams-nav-btn ${isActive ? "is-active" : ""}`}
            >
              <span className="ams-nav-ico">
                <Icon size={18} strokeWidth={1.8} aria-hidden="true" />
              </span>
              <span className="ams-nav-text">{item.label}</span>
            </button>
          );
        })}
      </nav>

      <div className="ams-side-foot">
        <button type="button" onClick={onLogout} className="ams-nav-btn" title="Sign out">
          <span className="ams-nav-ico">
            <LogOut size={18} strokeWidth={1.8} aria-hidden="true" />
          </span>
          <span className="ams-nav-text">Sign out</span>
        </button>
      </div>
    </aside>
  );
}
