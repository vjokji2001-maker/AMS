import {
  Building2,
  Users,
  PieChart,
  CheckSquare,
  CalendarDays,
  History,
  LogOut,
} from "lucide-react";
import { NAV_GROUPS } from "./navigation";
import AmsLogo from "../components/AmsLogo";

const NAV_ICONS = {
  "combined-dashboard": PieChart,
  students: Users,
  companies: Building2,
  attendance: CheckSquare,
  "student-history": History,
  holidays: CalendarDays,
};

export default function Sidebar({ active, onSelect, onLogout, readOnly = false }) {
  const activeKey = active === "dashboard" ? "combined-dashboard" : active;

  return (
    <aside className="ams-side">
      <div className="ams-side-brand">
        <AmsLogo variant="dark" className="ams-side-logo" />
      </div>

      <nav className="ams-side-nav" aria-label="Main navigation">
        {NAV_GROUPS.map((group, groupIndex) => (
          <div key={group.heading || `group-${groupIndex}`} className="ams-side-group">
            {group.heading && (
              <p className="ams-side-group-label" aria-hidden="true">
                {group.heading}
              </p>
            )}
            <div className="ams-side-group-items">
              {group.items.map((item) => {
                const isActive = activeKey === item.key;
                const Icon = NAV_ICONS[item.key] || PieChart;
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
            </div>
          </div>
        ))}
      </nav>

      <div className="ams-side-foot">
        <button
          type="button"
          onClick={onLogout}
          className="ams-nav-btn"
          title={readOnly ? "Back to Super Admin" : "Sign out"}
        >
          <span className="ams-nav-ico">
            <LogOut size={18} strokeWidth={1.8} aria-hidden="true" />
          </span>
          <span className="ams-nav-text">{readOnly ? "Back to Super Admin" : "Sign out"}</span>
        </button>
      </div>
    </aside>
  );
}
