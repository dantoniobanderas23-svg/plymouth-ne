import React, { useState } from "react";
import { Link, NavLink, Outlet } from "react-router-dom";
import {
  LayoutDashboard,
  FileText,
  ClipboardList,
  CalendarDays,
  Briefcase,
  Users,
  Globe,
  LogOut,
  Menu,
  LayoutTemplate,
} from "lucide-react";
import { base44 } from "@/api/base44Client";
import { useAuth } from "@/lib/AuthContext";
import { isAdministrator, displayName } from "@/lib/adminAccess";

const LOGO = "https://media.base44.com/images/public/6a42d4792fba96a6b80eb92d/b5283448f_ChatGPTImageJul10202603_42_35PM.png";

const navItems = [
  { label: "Dashboard", path: "/admin/dashboard", icon: LayoutDashboard },
  { label: "Website Content", path: "/admin/content", icon: LayoutTemplate },
  { label: "Agendas", path: "/admin/agendas", icon: FileText },
  { label: "Meeting Minutes", path: "/admin/minutes", icon: ClipboardList },
  { label: "Events", path: "/admin/events", icon: CalendarDays },
  { label: "Job Openings", path: "/admin/jobs", icon: Briefcase },
];

export default function AdminLayout() {
  const { user } = useAuth();
  const [open, setOpen] = useState(false);

  const items = isAdministrator(user)
    ? [...navItems, { label: "Employees", path: "/admin/employees", icon: Users }]
    : navItems;

  const signOut = () => base44.auth.logout("/admin");

  const sidebar = (
    <div className="flex flex-col h-full bg-[#1e3a5f] text-[#F8FAFC]">
      <div className="px-5 py-5 border-b border-[#F8FAFC]/10">
        <Link to="/admin/dashboard" className="flex items-center gap-3" onClick={() => setOpen(false)}>
          <img src={LOGO} alt="Village of Plymouth" className="w-10 h-10 object-contain" />
          <div className="leading-tight">
            <span className="font-heading font-semibold block text-sm">Plymouth</span>
            <span className="text-[10px] tracking-[0.18em] uppercase text-[#F8FAFC]/50">Staff Dashboard</span>
          </div>
        </Link>
      </div>

      <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
        {items.map(({ label, path, icon: Icon }) => (
          <NavLink
            key={path}
            to={path}
            onClick={() => setOpen(false)}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                isActive ? "bg-[#2563eb] text-white" : "text-[#F8FAFC]/65 hover:bg-[#F8FAFC]/8 hover:text-[#F8FAFC]"
              }`
            }
          >
            <Icon size={18} />
            {label}
          </NavLink>
        ))}
      </nav>

      <div className="px-3 py-4 border-t border-[#F8FAFC]/10 space-y-1">
        <Link
          to="/"
          className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-[#F8FAFC]/65 hover:bg-[#F8FAFC]/8 hover:text-[#F8FAFC] transition-colors"
        >
          <Globe size={18} />
          View Website
        </Link>
        <button
          onClick={signOut}
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-[#F8FAFC]/65 hover:bg-[#F8FAFC]/8 hover:text-[#F8FAFC] transition-colors"
        >
          <LogOut size={18} />
          Sign Out
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#1e3a5f]">
      <aside className="hidden lg:flex fixed inset-y-0 left-0 w-64 z-40">{sidebar}</aside>

      {open && (
        <div className="lg:hidden fixed inset-0 z-50">
          <div className="absolute inset-0 bg-[#1e3a5f]/40" onClick={() => setOpen(false)} />
          <div className="relative w-64 h-full">{sidebar}</div>
        </div>
      )}

      <div className="lg:pl-64">
        <header className="sticky top-0 z-30 bg-white/95 backdrop-blur border-b border-[#1e3a5f]/8">
          <div className="flex items-center justify-between gap-3 px-4 sm:px-6 lg:px-10 h-16">
            <div className="flex items-center gap-3 min-w-0">
              <button
                onClick={() => setOpen(true)}
                className="lg:hidden w-10 h-10 flex items-center justify-center rounded-lg hover:bg-[#1e3a5f]/5"
                aria-label="Open menu"
              >
                <Menu size={22} />
              </button>
              <div className="min-w-0">
                <p className="text-[10px] uppercase tracking-[0.2em] text-[#1e3a5f]/40 font-semibold">
                  Village of Plymouth
                </p>
                <p className="text-sm font-medium truncate">
                  {displayName(user)} · {isAdministrator(user) ? "Administrator" : "Editor"}
                </p>
              </div>
            </div>
          </div>
        </header>

        <main className="px-4 sm:px-6 lg:px-10 py-8 lg:py-10">
          <Outlet />
        </main>
      </div>
    </div>
  );
}