import React, { useMemo } from "react";
import {
  format,
  startOfMonth,
  endOfMonth,
  startOfWeek,
  endOfWeek,
  eachDayOfInterval,
  isSameMonth,
  isSameDay,
  addMonths,
  subMonths,
  isToday,
} from "date-fns";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { parseEventDate } from "@/lib/eventDate";

export const categoryColors = {
  "Board Meeting": "bg-[#2563eb]",
  "Community Event": "bg-[#475569]",
  "Public Hearing": "bg-[#1e3a5f]",
  Holiday: "bg-red-500",
  Utility: "bg-amber-500",
  Recreation: "bg-green-500",
  Other: "bg-[#64748b]",
};

const weekDays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

export default function CalendarGrid({
  events = [],
  selectedDate,
  onSelectDate,
  currentMonth,
  onMonthChange,
}) {
  const monthStart = startOfMonth(currentMonth);
  const monthEnd = endOfMonth(currentMonth);
  const calendarStart = startOfWeek(monthStart);
  const calendarEnd = endOfWeek(monthEnd);
  const days = eachDayOfInterval({ start: calendarStart, end: calendarEnd });

  const eventsByDay = useMemo(() => {
    const map = new Map();
    for (const event of events) {
      if (!event?.date) continue;
      const parsed = parseEventDate(event.date);
      if (!parsed || Number.isNaN(parsed.getTime?.())) continue;
      const key = format(parsed, "yyyy-MM-dd");
      const list = map.get(key) || [];
      list.push(event);
      map.set(key, list);
    }
    return map;
  }, [events]);

  const handleToday = () => {
    const now = new Date();
    onMonthChange(now);
    onSelectDate(now);
  };

  return (
    <div className="rounded-2xl border border-[#1e3a5f]/8 bg-white p-4 lg:p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="font-heading text-xl font-bold text-[#1e3a5f]">
          {format(currentMonth, "MMMM yyyy")}
        </h3>
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => onMonthChange(subMonths(currentMonth, 1))}
            className="w-9 h-9 flex items-center justify-center rounded-lg hover:bg-[#1e3a5f]/5 transition-colors"
            aria-label="Previous month"
          >
            <ChevronLeft size={18} className="text-[#1e3a5f]" />
          </button>
          <button
            type="button"
            onClick={handleToday}
            className="px-3 py-1.5 text-xs font-semibold text-[#1e3a5f] rounded-lg hover:bg-[#1e3a5f]/5 transition-colors"
          >
            Today
          </button>
          <button
            type="button"
            onClick={() => onMonthChange(addMonths(currentMonth, 1))}
            className="w-9 h-9 flex items-center justify-center rounded-lg hover:bg-[#1e3a5f]/5 transition-colors"
            aria-label="Next month"
          >
            <ChevronRight size={18} className="text-[#1e3a5f]" />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-7 mb-2">
        {weekDays.map((day) => (
          <div
            key={day}
            className="text-center text-[10px] font-semibold tracking-wider uppercase text-[#1e3a5f]/40 py-2"
          >
            {day}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-7 gap-1">
        {days.map((day) => {
          const dayKey = format(day, "yyyy-MM-dd");
          const dayEvents = eventsByDay.get(dayKey) || [];
          const inMonth = isSameMonth(day, currentMonth);
          const selected = isSameDay(day, selectedDate);
          const today = isToday(day);

          return (
            <button
              key={dayKey}
              type="button"
              onClick={() => onSelectDate(day)}
              className={`relative aspect-square flex flex-col items-center justify-start p-1.5 rounded-lg transition-all ${
                selected
                  ? "bg-[#2563eb] text-white"
                  : inMonth
                  ? "hover:bg-[#1e3a5f]/5 text-[#1e3a5f]"
                  : "text-[#1e3a5f]/20"
              }`}
            >
              <span
                className={`text-sm ${
                  today && !selected ? "font-bold text-[#2563eb]" : ""
                } ${!inMonth ? "opacity-30" : ""}`}
              >
                {format(day, "d")}
              </span>
              {dayEvents.length > 0 && (
                <div className="flex flex-wrap gap-0.5 mt-1 justify-center">
                  {dayEvents.slice(0, 3).map((e, i) => (
                    <span
                      key={e.id ?? `${dayKey}-${i}`}
                      className={`w-1.5 h-1.5 rounded-full ${
                        selected
                          ? "bg-white"
                          : categoryColors[e.category] || "bg-[#64748b]"
                      }`}
                    />
                  ))}
                </div>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
