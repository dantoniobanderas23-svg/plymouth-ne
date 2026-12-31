import React, { useEffect, useState } from "react";
import { format } from "date-fns";
import { base44 } from "@/api/base44Client";
import { openPrivateFile } from "@/lib/adminFiles";
import { parseEventDate } from "@/lib/eventDate";
import { useToast } from "@/components/ui/use-toast";
import { ChevronDown, Download, FileText } from "lucide-react";

export default function MeetingRecords() {
  const { toast } = useToast();
  const [docs, setDocs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [openYears, setOpenYears] = useState(new Set());

  useEffect(() => {
    const load = async () => {
      try {
        const page = await base44.entities.MeetingDocument.filter(
          { status: "published" },
          { sort: "-meeting_date", limit: 300 }
        );
        const items = page.items || [];
        setDocs(items);
        const firstYear = items[0]?.meeting_date
          ? String(items[0].meeting_date).slice(0, 4)
          : null;
        setOpenYears(new Set(firstYear ? [firstYear] : []));
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  const open = async (doc) => {
    try {
      await openPrivateFile(doc.file_uri);
    } catch (err) {
      toast({
        title: "Could not open the document",
        description: err.message,
        variant: "destructive",
      });
    }
  };

  const toggleYear = (year) => {
    setOpenYears((prev) => {
      const next = new Set(prev);
      if (next.has(year)) next.delete(year);
      else next.add(year);
      return next;
    });
  };

  const years = Array.from(
    new Set(
      docs.map((d) =>
        d.meeting_date ? String(d.meeting_date).slice(0, 4) : "Undated"
      )
    )
  ).sort((a, b) => b.localeCompare(a));

  if (loading) {
    return (
      <div className="space-y-3">
        {[1, 2, 3].map((i) => (
          <div
            key={i}
            className="h-16 rounded-2xl bg-white/60 border border-[#1e3a5f]/6 animate-pulse"
          />
        ))}
      </div>
    );
  }

  if (years.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-[#1e3a5f]/15 bg-white/40 p-10 text-center">
        <FileText size={32} className="mx-auto text-[#1e3a5f]/15 mb-3" />
        <p className="text-sm text-[#1e3a5f]/45">
          Meeting agendas and minutes will be posted here as they become available.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {years.map((year) => {
        const isOpen = openYears.has(year);
        const yearDocs = docs.filter(
          (d) =>
            (d.meeting_date ? String(d.meeting_date).slice(0, 4) : "Undated") ===
            year
        );

        const byDate = {};
        yearDocs.forEach((doc) => {
          const key = doc.meeting_date || "undated";
          byDate[key] = byDate[key] || {
            date: doc.meeting_date,
            agendas: [],
            minutes: [],
          };
          if (doc.document_type === "minutes") {
            byDate[key].minutes.push(doc);
          } else {
            byDate[key].agendas.push(doc);
          }
        });
        const rows = Object.values(byDate).sort((a, b) =>
          String(b.date || "").localeCompare(String(a.date || ""))
        );

        return (
          <div
            key={year}
            className="rounded-2xl border border-[#1e3a5f]/8 bg-white/60 overflow-hidden"
          >
            <button
              type="button"
              onClick={() => toggleYear(year)}
              className="w-full flex items-center justify-between p-5 hover:bg-white transition-colors"
            >
              <span className="font-heading font-bold text-[#1e3a5f] text-xl">
                {year}
              </span>
              <ChevronDown
                size={20}
                className={`text-[#475569] transition-transform duration-200 ${
                  isOpen ? "rotate-180" : ""
                }`}
              />
            </button>
            {isOpen && (
              <div className="border-t border-[#1e3a5f]/6">
                {rows.map((row) => (
                  <div
                    key={row.date || "undated"}
                    className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-5 py-4 border-b border-[#1e3a5f]/4 last:border-0"
                  >
                    <div className="min-w-0">
                      <p className="font-medium text-[#1e3a5f] text-sm">
                        {row.date
                          ? format(parseEventDate(row.date), "MMMM d, yyyy")
                          : "Meeting"}
                      </p>
                      <p className="text-xs text-[#1e3a5f]/45 mt-0.5">
                        {(row.agendas[0] || row.minutes[0])?.title}
                      </p>
                    </div>
                    <div className="flex flex-wrap items-center gap-2 flex-shrink-0">
                      {row.agendas.length > 0 ? (
                        row.agendas.map((agenda, idx) => (
                          <button
                            key={agenda.id ?? `agenda-${idx}`}
                            type="button"
                            onClick={() => open(agenda)}
                            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#2563eb]/10 text-[#2563eb] hover:bg-[#2563eb]/20 transition-colors text-xs font-semibold"
                          >
                            <Download size={14} />
                            {row.agendas.length > 1
                              ? `Agenda ${idx + 1}`
                              : "Agenda"}
                          </button>
                        ))
                      ) : (
                        <span className="px-3 py-1.5 text-[10px] text-[#1e3a5f]/25 font-medium">
                          No Agenda
                        </span>
                      )}
                      {row.minutes.length > 0 ? (
                        row.minutes.map((minutesDoc, idx) => (
                          <button
                            key={minutesDoc.id ?? `minutes-${idx}`}
                            type="button"
                            onClick={() => open(minutesDoc)}
                            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#475569]/10 text-[#475569] hover:bg-[#475569]/20 transition-colors text-xs font-semibold"
                          >
                            <Download size={14} />
                            {row.minutes.length > 1
                              ? `Minutes ${idx + 1}`
                              : "Minutes"}
                          </button>
                        ))
                      ) : (
                        <span className="px-3 py-1.5 text-[10px] text-[#1e3a5f]/25 font-medium">
                          No Minutes
                        </span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
