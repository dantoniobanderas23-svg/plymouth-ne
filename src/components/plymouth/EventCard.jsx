import React from "react";
import { Clock, MapPin, Phone } from "lucide-react";

const categoryStyles = {
  "Board Meeting": "bg-[#2563eb]/10 text-[#2563eb] border-[#2563eb]/20",
  "Community Event": "bg-[#475569]/10 text-[#475569] border-[#475569]/20",
  "Public Hearing": "bg-[#1e3a5f]/8 text-[#1e3a5f]/70 border-[#1e3a5f]/15",
  Holiday: "bg-red-500/10 text-red-600 border-red-500/20",
  Utility: "bg-amber-500/10 text-amber-600 border-amber-500/20",
  Recreation: "bg-green-500/10 text-green-600 border-green-500/20",
  Other: "bg-[#64748b]/10 text-[#64748b] border-[#64748b]/20",
};

export default function EventCard({ event }) {
  return (
    <div className="rounded-2xl border border-[#1e3a5f]/6 bg-white/60 hover:bg-white hover:shadow-md hover:shadow-[#2563eb]/8 transition-all duration-200 overflow-hidden">
      {event.image_url && (
        <img src={event.image_url} alt={event.title} className="w-full h-40 object-cover" />
      )}
      <div className="p-5">
        <div className="flex items-start justify-between gap-3 mb-2">
          <h3 className="font-heading font-semibold text-[#1e3a5f] text-base leading-snug">
            {event.title}
          </h3>
          {event.category && (
            <span
              className={`text-[10px] font-semibold px-2.5 py-1 rounded-full border whitespace-nowrap ${
                categoryStyles[event.category] || categoryStyles["Other"]
              }`}
            >
              {event.category}
            </span>
          )}
        </div>
        {event.description && (
          <p className="text-[#1e3a5f]/50 text-sm leading-relaxed mb-3">
            {event.description}
          </p>
        )}
        <div className="flex flex-wrap items-center gap-4 pt-3 border-t border-[#1e3a5f]/6">
          {event.start_time && (
            <div className="flex items-center gap-1.5">
              <Clock size={14} className="text-[#475569]" />
              <span className="text-[#1e3a5f]/60 text-xs font-medium">
                {event.start_time}
                {event.end_time ? ` – ${event.end_time}` : ""}
              </span>
            </div>
          )}
          {event.location && (
            <div className="flex items-center gap-1.5">
              <MapPin size={14} className="text-[#475569]" />
              <span className="text-[#1e3a5f]/60 text-xs">{event.location}</span>
            </div>
          )}
          {event.contact_info && (
            <div className="flex items-center gap-1.5">
              <Phone size={14} className="text-[#475569]" />
              <span className="text-[#1e3a5f]/60 text-xs">{event.contact_info}</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}