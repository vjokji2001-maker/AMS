import { useEffect, useMemo, useState } from "react";
import { Building2, Users, CheckCircle2, Activity, ArrowRight } from "lucide-react";
import { clearSession, getSessionItem } from "../common/session";
import Sidebar from "./Sidebar";
import CompanyManagement from "./CompanyManagement";
import StudentManagement from "./StudentManagement";
import AttendanceMonitoring from "./AttendanceMonitoring";
import CombinedDashboard from "./CombinedDashboard";
import HolidayManagement from "./HolidayManagement";
import StudentAttendanceHistory from "./StudentAttendanceHistory";
import { ADMIN_ENDPOINTS } from "../common/apiEndpoints";
import apiHeaders from "../common/apiHeader";

function Card({ title, subtitle, action, children, className = "" }) {
  return (
    <div className={`rounded-xl border border-slate-200 bg-white p-4 shadow-sm ${className}`}>
      {(title || subtitle || action) && (
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            {title && <h3 className="text-[15px] font-semibold leading-tight text-slate-900">{title}</h3>}
            {subtitle && <p className="mt-1 text-[12.5px] text-slate-500">{subtitle}</p>}
          </div>
          {action}
        </div>
      )}
      <div className={title || subtitle || action ? "mt-3" : ""}>{children}</div>
    </div>
  );
}

const STAT_ICON_STYLES = {
  violet: { bg: "rgba(139, 92, 246, 0.14)", color: "var(--accent)" },
  cyan: { bg: "rgba(34, 211, 238, 0.14)", color: "var(--accent-2)" },
  green: { bg: "rgba(52, 211, 153, 0.14)", color: "var(--success)" },
  amber: { bg: "rgba(251, 191, 36, 0.14)", color: "var(--warning)" },
};

function StatCard({ label, value, sub, icon: Icon, iconTone = "violet" }) {
  const tone = STAT_ICON_STYLES[iconTone] || STAT_ICON_STYLES.violet;
  return (
    <div className="ams-stat flex items-start justify-between gap-3 rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
      <div className="min-w-0">
        <p className="text-[12.5px] font-medium uppercase tracking-wide text-slate-500">{label}</p>
        <p className="mt-1.5 text-[26px] font-bold leading-none text-slate-900">{value}</p>
        {sub && <p className="mt-1.5 truncate text-[12.5px] text-slate-500">{sub}</p>}
      </div>
      {Icon && (
        <div
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg"
          style={{ backgroundColor: tone.bg, color: tone.color }}
          aria-hidden="true"
        >
          <Icon size={18} strokeWidth={1.8} />
        </div>
      )}
    </div>
  );
}

const AVATAR_TONES = [
  { bg: "rgba(139, 92, 246, 0.18)", color: "var(--accent)" },
  { bg: "rgba(34, 211, 238, 0.18)", color: "var(--accent-2)" },
  { bg: "rgba(52, 211, 153, 0.18)", color: "var(--success)" },
  { bg: "rgba(251, 191, 36, 0.18)", color: "var(--warning)" },
  { bg: "rgba(248, 113, 113, 0.18)", color: "var(--danger)" },
];

function getCompanyInitials(name = "") {
  const parts = String(name).trim().split(/\s+/).filter(Boolean);
  if (!parts.length) return "C";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[1][0]).toUpperCase();
}

function DashboardOverview({ companies, stats, onNavigate, onNavigateWithAction, readOnly = false, canManageCompanies = false }) {
  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-[12.5px] font-semibold uppercase tracking-wide text-slate-500">Overview</p>
          <h1 className="text-[22px] font-bold leading-tight tracking-tight text-slate-900">Institutional Dashboard</h1>
        </div>
        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => onNavigateWithAction ? onNavigateWithAction("companies", "add") : onNavigate("companies")}
            className="ams-btn-gradient inline-flex h-[38px] items-center justify-center rounded-[8px] px-4 text-[14px] font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
          >
            {canManageCompanies ? "Manage Companies" : readOnly ? "View Companies" : "+ Add Company"}
          </button>
          <button
            type="button"
            onClick={() => onNavigate("students")}
            className="ams-btn-outline inline-flex h-[38px] items-center justify-center rounded-[8px] px-4 text-[14px] font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
          >
            {readOnly ? "View Students" : "Manage Students"}
          </button>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Partner Companies" value={stats.companies} sub="Active hosts" icon={Building2} iconTone="violet" />
        <StatCard label="Enrolled Students" value={stats.totalStudents} sub="Mapped" icon={Users} iconTone="cyan" />
        <StatCard label="Active Status" value={stats.activeCompanies} sub="Operational" icon={CheckCircle2} iconTone="green" />
        <StatCard label="Attendance Engine" value="LIVE" sub="IST" icon={Activity} iconTone="amber" />
      </div>

      <div className="grid items-start gap-4 lg:grid-cols-3">
        <Card
          title="Partner Companies"
          subtitle="Active institutional affiliations"
          className="lg:col-span-2"
          action={
            companies.length > 0 && (
              <button
                type="button"
                onClick={() => onNavigate("companies")}
                className="inline-flex h-[38px] shrink-0 items-center rounded-[8px] px-2 text-[14px] font-semibold text-[var(--accent)] transition hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
              >
                View all ({companies.length}) →
              </button>
            )
          }
        >
          {companies.length === 0 ? (
            <div className="py-8 text-center text-slate-500">
              <p className="text-[14px] font-medium text-slate-700">No partner companies onboarded yet.</p>
              <p className="mt-1 text-[12.5px] text-slate-500">
                {readOnly
                  ? "No partner companies have been registered by this organization."
                  : 'Click "+ Add Company" to register your first partner industry.'}
              </p>
            </div>
          ) : (
            <div className="max-h-[296px] overflow-y-auto">
              {companies.slice(0, 8).map((c, idx) => {
                const displayName = c.name || c.companyName || "Company";
                const avatarTone = AVATAR_TONES[idx % AVATAR_TONES.length];
                const studentCount = c.interns || 0;
                const statusText = c.status || "ACTIVE";
                const isActiveStatus = String(statusText).toUpperCase() === "ACTIVE";
                return (
                  <div
                    key={c.id}
                    className="flex items-center justify-between gap-3 border-b border-slate-100 py-3 first:pt-0 last:border-b-0 last:pb-0"
                    style={{ borderColor: "var(--border)" }}
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      <div
                        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-[12.5px] font-bold"
                        style={{ backgroundColor: avatarTone.bg, color: avatarTone.color }}
                        aria-hidden="true"
                      >
                        {getCompanyInitials(displayName)}
                      </div>
                      <div className="min-w-0">
                        <p className="truncate text-[14px] font-semibold text-slate-800">
                          {displayName}
                        </p>
                        <p className="truncate text-[12.5px] text-slate-500">
                          {c.code || c.companyCode || `Code: ${c.id}`} · {c.location || "On-site"} · Work: {c.workingDays || "Mon - Fri"}
                        </p>
                      </div>
                    </div>
                    <div className="flex shrink-0 items-center gap-3">
                      <span className="text-[12.5px] font-medium tabular-nums text-slate-500">
                        {studentCount} {studentCount === 1 ? "student" : "students"}
                      </span>
                      <span
                        className={`inline-block rounded-full px-2.5 py-0.5 text-[12.5px] font-semibold ${
                          isActiveStatus
                            ? "ams-badge-active border border-emerald-200 bg-emerald-50 text-emerald-700"
                            : "border border-slate-200 bg-slate-100 text-slate-600"
                        }`}
                      >
                        {isActiveStatus ? "Active" : statusText}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </Card>

        <Card title="Quick Management" subtitle="Administrative shortcuts">
          <div className="space-y-2">
            <button
              type="button"
              onClick={() => onNavigate("companies")}
              className="flex w-full items-center justify-between rounded-[8px] border border-slate-200 bg-slate-50 px-3 py-2.5 text-left transition hover:border-[var(--accent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
            >
              <div className="min-w-0">
                <p className="text-[14px] font-semibold text-slate-800">Company Management</p>
                <p className="truncate text-[12.5px] text-slate-500">
                  {canManageCompanies
                    ? "Create and update company records"
                    : readOnly
                      ? "Review companies and working days"
                      : "Register companies and working days"}
                </p>
              </div>
              <ArrowRight size={18} strokeWidth={1.8} className="ml-2 shrink-0 text-[var(--accent)]" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate("students")}
              className="flex w-full items-center justify-between rounded-[8px] border border-slate-200 bg-slate-50 px-3 py-2.5 text-left transition hover:border-[var(--accent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
            >
              <div className="min-w-0">
                <p className="text-[14px] font-semibold text-slate-800">Student Directory</p>
                <p className="truncate text-[12.5px] text-slate-500">
                  {readOnly ? "Review student records and status" : "Enroll students and credentials"}
                </p>
              </div>
              <ArrowRight size={18} strokeWidth={1.8} className="ml-2 shrink-0 text-[var(--accent)]" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate("attendance")}
              className="flex w-full items-center justify-between rounded-[8px] border border-slate-200 bg-slate-50 px-3 py-2.5 text-left transition hover:border-[var(--accent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
            >
              <div className="min-w-0">
                <p className="text-[14px] font-semibold text-slate-800">Attendance Roster</p>
                <p className="truncate text-[12.5px] text-slate-500">Monitor daily student presence</p>
              </div>
              <ArrowRight size={18} strokeWidth={1.8} className="ml-2 shrink-0 text-[var(--accent)]" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate("holidays")}
              className="flex w-full items-center justify-between rounded-[8px] border border-slate-200 bg-slate-50 px-3 py-2.5 text-left transition hover:border-[var(--accent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
            >
              <div className="min-w-0">
                <p className="text-[14px] font-semibold text-slate-800">Holiday Calendar</p>
                <p className="truncate text-[12.5px] text-slate-500">
                  {readOnly ? "View college & company holidays" : "Manage college & company holidays"}
                </p>
              </div>
              <ArrowRight size={18} strokeWidth={1.8} className="ml-2 shrink-0 text-[var(--accent)]" aria-hidden="true" />
            </button>
          </div>
        </Card>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-[var(--success)]" aria-hidden="true" />
            <p className="text-[14px] font-semibold text-slate-900">Today&apos;s Attendance Stream Active</p>
          </div>
          <p className="mt-1 text-[12.5px] text-slate-500">
            Real-time attendance events logged via the Student Portal are verified under the Attendance tab.
          </p>
        </div>
        <button
          type="button"
          onClick={() => onNavigate("attendance")}
          className="ams-btn-outline inline-flex h-[38px] shrink-0 items-center justify-center rounded-[8px] px-4 text-[14px] font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
        >
          Open Attendance →
        </button>
      </div>
    </>
  );
}

export default function CollegeAdminDashboard({
  readOnly = false,
  allowCompanyManagement = false,
  superAdminOrganizationId = null,
  superAdminOrganizationName = null,
  onExitSuperAdminView,
}) {
  const [active, setActive] = useState("combined-dashboard");
  const [companies, setCompanies] = useState([]);
  const [combinedStudentTotal, setCombinedStudentTotal] = useState(null);
  const [selectedAttendanceCompanyId, setSelectedAttendanceCompanyId] = useState("");
  const [companyAction, setCompanyAction] = useState(null); // "add" to auto-open add form

  // Clear companyAction when leaving companies page
  useEffect(() => {
    if (active !== "companies") {
      setCompanyAction(null);
    }
  }, [active]);

  useEffect(() => {
    let ignore = false;
    const fetchDashboardData = async () => {
      try {
        const [companiesRes, combinedRes] = await Promise.all([
          fetch(ADMIN_ENDPOINTS.COMPANIES_LIST, { headers: apiHeaders() }),
          fetch(ADMIN_ENDPOINTS.COMBINED_ATTENDANCE(), { headers: apiHeaders() }).catch(() => null),
        ]);
        if (companiesRes.status === 401) {
          clearSession();
          window.location.replace(`${import.meta.env.BASE_URL}login`);
          return;
        }
        const companiesJson = await companiesRes.json().catch(() => ({}));
        const combinedJson = combinedRes && combinedRes.ok ? await combinedRes.json().catch(() => ({})) : {};

        const studentCountsByCompany = new Map();
        if (combinedJson.success && Array.isArray(combinedJson.data?.companies)) {
          combinedJson.data.companies.forEach((item) => {
            if (item.companyId != null) {
              studentCountsByCompany.set(item.companyId, item.totalStudents || 0);
            }
          });
        }

        if (companiesRes.ok && companiesJson.success && Array.isArray(companiesJson.data)) {
          if (!ignore) {
            setCompanies(
              companiesJson.data.map((c) => ({
                id: c.id,
                name: c.companyName,
                code: c.companyCode,
                interns: studentCountsByCompany.get(c.id) ?? c.totalStudents ?? 0,
                ...c,
              }))
            );
            if (combinedJson.success && combinedJson.data?.summary?.totalStudents != null) {
              setCombinedStudentTotal(combinedJson.data.summary.totalStudents);
            }
          }
        }
      } catch {
        // Fallback to empty list
      }
    };
    fetchDashboardData();
    return () => {
      ignore = true;
    };
  }, []);

  const stats = useMemo(() => {
    const companySum = companies.reduce((sum, c) => sum + (c.interns || 0), 0);
    const totalStudents = combinedStudentTotal ?? companySum;
    const activeCompanies = companies.filter((c) => c.status === "ACTIVE").length;
    return {
      companies: companies.length,
      totalStudents,
      activeCompanies,
    };
  }, [companies, combinedStudentTotal]);

  const handleLogout = () => {
    if (readOnly && typeof onExitSuperAdminView === "function") {
      onExitSuperAdminView();
      return;
    }
    clearSession();
    window.location.replace(`${import.meta.env.BASE_URL}login`);
  };

  const addCompany = (c) => {
    setCompanies((list) => [...list, c]);
  };

  const updateCompany = (updated) => {
    setCompanies((list) =>
      list.map((c) =>
        c.id === updated.id
          ? {
              ...c,
              ...updated,
              name: updated.name || updated.companyName || c.name || c.companyName,
              companyName: updated.companyName || updated.name || c.companyName || c.name,
              code: updated.code || updated.companyCode || c.code || c.companyCode,
              companyCode: updated.companyCode || updated.code || c.companyCode || c.code,
            }
          : c
      )
    );
  };

  const collegeName = readOnly
    ? (superAdminOrganizationName || superAdminOrganizationId || "Selected organization")
    : (getSessionItem("FullName") || getSessionItem("CollegeId") || "College Administrator");

  const handleNavigateWithAction = (target, action) => {
    setActive(target);
    if (target === "companies") {
      setCompanyAction(action);
    }
  };

  const renderMain = () => {
    if (active === "companies") {
      return (
        <CompanyManagement
          companies={companies}
          onCompanyAdded={addCompany}
          onCompanyUpdated={updateCompany}
          readOnly={readOnly}
          allowCompanyManagement={allowCompanyManagement}
          initialAction={companyAction}
        />
      );
    }
    if (active === "students") {
      return <StudentManagement companies={companies} readOnly={readOnly} />;
    }
    if (active === "holidays") {
      return <HolidayManagement companies={companies} readOnly={readOnly} />;
    }
    if (active === "student-history") {
      return <StudentAttendanceHistory readOnly={readOnly} />;
    }
    if (active === "attendance") {
      return <AttendanceMonitoring companies={companies} initialCompanyId={selectedAttendanceCompanyId} readOnly={readOnly} />;
    }
    return (
      <CombinedDashboard
        companies={companies}
        collegeName={collegeName}
        onInspectCompany={(companyId) => {
          setSelectedAttendanceCompanyId(String(companyId));
          setActive("attendance");
        }}
      />
    );
  };

  return (
    <div className="flex min-h-screen bg-slate-50">
      <div className="ams-sidebar-wrapper">
        <Sidebar active={active} onSelect={setActive} onLogout={handleLogout} readOnly={readOnly} />
      </div>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-10 flex min-h-[58px] flex-wrap items-center justify-between gap-2 border-b border-slate-200 bg-white/90 px-5 py-2 backdrop-blur">
          <div className="min-w-0">
            <p className="text-[12.5px] font-medium uppercase tracking-wide text-slate-500">
              {readOnly ? "Super Admin · Organization support mode" : "College Administration Portal"}
            </p>
            <p className="truncate text-[14px] font-semibold leading-tight text-slate-900">{collegeName}</p>
          </div>
          <div className="flex items-center gap-2.5">
            <span
              className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-700"
              aria-label="Live status"
            >
              <span className="h-2 w-2 rounded-full bg-emerald-500" aria-hidden="true" />
              Live
            </span>
          </div>
        </header>

        {readOnly && (
          <div className="mx-5 mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-indigo-200 bg-indigo-50 px-4 py-3 text-[12.5px] text-indigo-900">
            <div>
              <p className="text-[14px] font-semibold">Super Admin support mode</p>
              <p className="text-[12.5px] text-indigo-700">
                {allowCompanyManagement
                  ? "Company creation, editing and status changes are enabled for this organization. Student, biometric and attendance write actions remain restricted."
                  : "You are viewing this organization's College Admin workspace in read-only mode."}
              </p>
            </div>
            <button type="button" onClick={handleLogout} className="ams-btn-outline inline-flex h-[38px] items-center justify-center rounded-[8px] px-4 text-[14px] font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]">
              Return to organizations
            </button>
          </div>
        )}

        <main className="flex-1 space-y-4 px-5 py-4">{renderMain()}</main>
      </div>
    </div>
  );
}
