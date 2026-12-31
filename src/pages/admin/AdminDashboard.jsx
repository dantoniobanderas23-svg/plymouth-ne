import React, { useEffect, useState } from "react";
import { formatDistanceToNow } from "date-fns";
import { Link } from "react-router-dom";
import { base44 } from "@/api/base44Client";
import { FileText, ClipboardList, CalendarDays, Briefcase, Plus, ArrowRight, LayoutTemplate } from "lucide-react";

const statCards = [
  { key: "agendas", label: "Published Agendas", icon: FileText, path: "/admin/agendas" },
  { key: "minutes", label: "Published Minutes", icon: ClipboardList, path: "/admin/minutes" },
  { key: "events", label: "Upcoming Events", icon: CalendarDays, path: "/admin/events" },
  { key: "jobs", label: "Open Positions", icon: Briefcase, path: "/admin/jobs" },
];

const quickActions = [
  { label: "Edit Website Content", path: "/admin/content", icon: LayoutTemplate },
  { label: "Add an Agenda", path: "/admin/agendas?new=1", icon: FileText },
  { label: "Upload Minutes", path: "/admin/minutes?new=1", icon: ClipboardList },
  { label: "Create an Event", path: "/admin/events?new=1", icon: CalendarDays },
  { label: "Post a Job Opening", path: "/admin/jobs?new=1", icon: Briefcase },
];

const kindLabels = {
  document: "Meeting document",
  event: "Event",
  job: "Job opening",
};

export default function AdminDashboard() {
  const [stats, setStats] = useState({ agendas: 0, minutes: 0, events: 0, jobs: 0 });
  const [activity, setActivity] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      const today = new Date().toISOString().slice(0, 10);
      try {
        const [agendas, minutes, events, jobs, docsPage, eventsPage, jobsPage] = await Promise.all([
          base44.entities.MeetingDocument.count({ document_type: "agenda", status: "published" }),
          base44.entities.MeetingDocument.count({ document_type: "minutes", status: "published" }),
          base44.entities.Event.count({ date: { $gte: today }, status: { $ne: "draft" } }),
          base44.entities.JobOpening.count({ status: "open" }),
          base44.entities.MeetingDocument.list({ sort: "-updated_date", limit: 4 }),
          base44.entities.Event.list({ sort: "-updated_date", limit: 4 }),
          base44.entities.JobOpening.list({ sort: "-updated_date", limit: 4 }),
        ]);
        setStats({ agendas, minutes, events, jobs });

        const merged = [
          ...(docsPage.items || []).map((d) => ({
            id: d.id,
            kind: "document",
            label: d.title,
            detail: d.document_type === "agenda" ? "Agenda" : "Minutes",
            status: d.status,
            date: d.updated_date || d.created_date,
          })),
          ...(eventsPage.items || []).map((e) => ({
            id: e.id,
            kind: "event",
            label: e.title,
            detail: e.date ? `Event · ${e.date}` : "Event",
            status: e.status || "published",
            date: e.updated_date || e.created_date,
          })),
          ...(jobsPage.items || []).map((j) => ({
            id: j.id,
            kind: "job",
            label: j.title,
            detail: "Job opening",
            status: j.status,
            date: j.updated_date || j.created_date,
          })),
        ]
          .sort((a, b) => new Date(b.date) - new Date(a.date))
          .slice(0, 6);

        setActivity(merged);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  return (
    <div>
      <div className="mb-8">
        <h1 className="font-heading text-2xl lg:text-3xl font-bold text-[#1e3a5f]">
          Welcome to the Village of Plymouth.
        </h1>
        <p className="text-[#1e3a5f]/55 mt-1">
          Everything you publish here appears on the Village of Plymouth website right away.
        </p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {statCards.map(({ key, label, icon: Icon, path }) => (
          <Link
            key={key}
            to={path}
            className="group bg-white rounded-2xl border border-[#1e3a5f]/8 p-5 hover:shadow-md hover:border-[#2563eb]/30 transition-all"
          >
            <div className="flex items-center justify-between mb-3">
              <div className="w-9 h-9 rounded-lg bg-[#2563eb]/10 flex items-center justify-center">
                <Icon size={17} className="text-[#1d4ed8]" />
              </div>
              <ArrowRight size={15} className="text-[#1e3a5f]/20 group-hover:text-[#2563eb] transition-colors" />
            </div>
            <p className="font-heading text-3xl font-bold text-[#1e3a5f]">
              {loading ? "–" : stats[key]}
            </p>
            <p className="text-xs text-[#1e3a5f]/50 mt-1">{label}</p>
          </Link>
        ))}
      </div>

      <div className="grid lg:grid-cols-5 gap-6">
        <section className="lg:col-span-3 bg-white rounded-2xl border border-[#1e3a5f]/8 p-6">
          <h2 className="font-heading text-lg font-bold text-[#1e3a5f] mb-4">Quick Actions</h2>
          <div className="grid sm:grid-cols-2 gap-3">
            {quickActions.map(({ label, path, icon: Icon }) => (
              <Link
                key={label}
                to={path}
                className="flex items-center gap-3 p-4 rounded-xl border border-[#1e3a5f]/8 hover:border-[#2563eb] hover:bg-[#2563eb]/4 transition-all"
              >
                <div className="w-8 h-8 rounded-lg bg-[#1e3a5f]/6 flex items-center justify-center flex-shrink-0">
                  <Icon size={16} className="text-[#1e3a5f]/70" />
                </div>
                <span className="text-sm font-medium text-[#1e3a5f]">{label}</span>
                <Plus size={14} className="ml-auto text-[#1e3a5f]/30" />
              </Link>
            ))}
          </div>
        </section>

        <section className="lg:col-span-2 bg-white rounded-2xl border border-[#1e3a5f]/8 p-6">
          <h2 className="font-heading text-lg font-bold text-[#1e3a5f] mb-4">Recent Activity</h2>
          {loading ? (
            <div className="space-y-3">
              {[1, 2, 3].map((i) => (
                <div key={i} className="h-12 rounded-lg bg-[#F1F5F9] animate-pulse" />
              ))}
            </div>
          ) : activity.length === 0 ? (
            <p className="text-sm text-[#1e3a5f]/45">
              Nothing yet. Add an agenda, event, or job opening to get started.
            </p>
          ) : (
            <ul className="space-y-3">
              {activity.map((item) => (
                <li key={`${item.kind}-${item.id}`} className="flex items-start gap-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#2563eb] mt-2 flex-shrink-0" />
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-[#1e3a5f] truncate">{item.label}</p>
                    <p className="text-[11px] text-[#1e3a5f]/40">
                      {kindLabels[item.kind]} · {item.status}
                      {item.date ? ` · ${formatDistanceToNow(new Date(item.date), { addSuffix: true })}` : ""}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </div>
  );
}