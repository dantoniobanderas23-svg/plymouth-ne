import React from "react";
import { format } from "date-fns";
import { CalendarDays } from "lucide-react";
import { parseEventDate } from "@/lib/eventDate";

export default function PastEventsArchive({ events = [] }) {
  if (!events.length) return null;

  const byYear = {};
  events.forEach((event) => {
    const raw = event?.date ? String(event.date).trim() : "";
    const year = /^\d{4}/.test(raw) ? raw.slice(0, 4) : "Undated";
    (byYear[year] = byYear[year] || []).push(event);
  });
  const years = Object.keys(byYear).sort((a, b) => {
    if (a === "Undated") return 1;
    if (b === "Undated") return -1;
    return b.localeCompare(a);
  });

  return (
    <div className="mt-16 pt-12 border-t border-[#1e3a5f]/8">
      <h2 className="font-heading text-2xl font-bold text-[#1e3a5f] mb-2">
        Past Events Archive
      </h2>
      <p className="text-sm text-[#1e3a5f]/45 mb-6">
        Looking back at what happened around Plymouth.
      </p>
      <div className="space-y-6">
        {years.map((year) => (
          <div key={year}>
            <h3 className="text-xs font-semibold tracking-[0.2em] uppercase text-[#1e3a5f]/40 mb-3">
              {year}
            </h3>
            <div className="bg-white/60 rounded-2xl border border-[#1e3a5f]/6 divide-y divide-[#1e3a5f]/4 overflow-hidden">
              {byYear[year].map((event, i) => {
                const parsed = event?.date ? parseEventDate(event.date) : null;
                const formattedDate =
                  parsed && !Number.isNaN(parsed.getTime?.())
                    ? format(parsed, "MMM d, yyyy")
                    : "";

                return (
                  <div
                    key={event.id ?? `${year}-${i}`}
                    className="flex flex-col sm:flex-row sm:items-center gap-2 px-5 py-3.5"
                  >
                    <span className="flex items-center gap-2 text-xs text-[#1e3a5f]/45 sm:w-40 flex-shrink-0">
                      <CalendarDays size={13} />
                      {formattedDate}
                    </span>
                    <span className="font-medium text-sm text-[#1e3a5f] flex-1 min-w-0">
                      {event.title}
                    </span>
                    {event.location && (
                      <span className="text-xs text-[#1e3a5f]/40 sm:text-right">
                        {event.location}
                      </span>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
