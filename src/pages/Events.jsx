import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { format, isSameDay, startOfDay } from "date-fns";
import { base44 } from "@/api/base44Client";
import Navbar from "@/components/plymouth/Navbar";
import Footer from "@/components/plymouth/Footer";
import PageHeader from "@/components/plymouth/PageHeader";
import CalendarGrid, { categoryColors } from "@/components/plymouth/CalendarGrid";
import EventCard from "@/components/plymouth/EventCard";
import PastEventsArchive from "@/components/plymouth/PastEventsArchive";
import { CalendarDays, CalendarCheck } from "lucide-react";
import { parseEventDate } from "@/lib/eventDate";

const categories = [
  "All",
  "Board Meeting",
  "Community Event",
  "Public Hearing",
  "Holiday",
  "Recreation",
  "Other",
];

export default function Events() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [filter, setFilter] = useState("All");

  useEffect(() => {
    const load = async () => {
      try {
        const data = await base44.entities.Event.list();
        const visible = (Array.isArray(data) ? data : data?.items || []).filter((e) => e.status !== "draft");
        setEvents(visible);
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  const filtered = events.filter(
    (e) => filter === "All" || e.category === filter
  );

  const selectedDayEvents = filtered
    .filter((e) => isSameDay(parseEventDate(e.date), selectedDate))
    .sort((a, b) => (a.start_time || "").localeCompare(b.start_time || ""));

  const today = startOfDay(new Date());
  const upcoming = filtered
    .filter((e) => parseEventDate(e.date) >= today)
    .sort((a, b) => parseEventDate(a.date) - parseEventDate(b.date))
    .slice(0, 6);

  const past = filtered
    .filter((e) => parseEventDate(e.date) < today)
    .sort((a, b) => parseEventDate(b.date) - parseEventDate(a.date));

  return (
    <div className="bg-[#F8FAFC] text-[#1e3a5f] min-h-screen">
      <Navbar />
      <main className="pt-16 lg:pt-20">
        <PageHeader
          contentKey="events"
          eyebrow="Events Calendar"
          title="What's Happening in Plymouth"
          subtitle="Stay informed about village board meetings, community gatherings, holidays, and local activities."
        />

        <section className="py-16 lg:py-24 relative">
          <div className="plat-grid absolute inset-0 pointer-events-none" />
          <div className="relative max-w-7xl mx-auto px-[4vw] lg:px-[8vw]">
            <div className="flex flex-wrap gap-2 mb-10">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setFilter(cat)}
                  className={`px-4 py-2 rounded-full text-xs font-medium transition-all ${
                    filter === cat
                      ? "bg-[#2563eb] text-white"
                      : "bg-[#1e3a5f]/5 text-[#1e3a5f]/60 hover:bg-[#1e3a5f]/8"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="grid lg:grid-cols-5 gap-8">
              <div className="lg:col-span-3">
                <CalendarGrid
                  events={filtered}
                  selectedDate={selectedDate}
                  onSelectDate={setSelectedDate}
                  currentMonth={currentMonth}
                  onMonthChange={setCurrentMonth}
                />

                <div className="flex flex-wrap items-center gap-x-4 gap-y-2 mt-4 px-2">
                  {Object.entries(categoryColors).map(([cat, color]) => (
                    <div key={cat} className="flex items-center gap-1.5">
                      <span className={`w-2.5 h-2.5 rounded-full ${color}`} />
                      <span className="text-[10px] text-[#1e3a5f]/40 font-medium">
                        {cat}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-2">
                <div className="mb-6">
                  <h3 className="font-heading text-lg font-bold text-[#1e3a5f] flex items-center gap-2">
                    <CalendarDays size={20} className="text-[#2563eb]" />
                    {format(selectedDate, "EEEE, MMMM d")}
                  </h3>
                  <p className="text-[#1e3a5f]/40 text-sm mt-1">
                    {selectedDayEvents.length}{" "}
                    {selectedDayEvents.length === 1 ? "event" : "events"}
                  </p>
                </div>

                {loading ? (
                  <div className="space-y-4">
                    {[1, 2].map((i) => (
                      <div
                        key={i}
                        className="p-5 rounded-2xl border border-[#1e3a5f]/6 bg-white/40 animate-pulse h-32"
                      />
                    ))}
                  </div>
                ) : selectedDayEvents.length > 0 ? (
                  <div className="space-y-4">
                    {selectedDayEvents.map((event, i) => (
                      <motion.div
                        key={event.id}
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.05 }}
                      >
                        <EventCard event={event} />
                      </motion.div>
                    ))}
                  </div>
                ) : (
                  <div className="p-8 rounded-2xl border border-dashed border-[#1e3a5f]/15 text-center">
                    <CalendarCheck
                      size={32}
                      className="text-[#1e3a5f]/15 mx-auto mb-3"
                    />
                    <p className="text-[#1e3a5f]/40 text-sm">
                      No events scheduled for this day.
                    </p>
                  </div>
                )}
              </div>
            </div>

            <div className="mt-16">
              <h2 className="font-heading text-2xl font-bold text-[#1e3a5f] mb-6">
                Upcoming Events
              </h2>
              {loading ? (
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {[1, 2, 3].map((i) => (
                    <div
                      key={i}
                      className="p-5 rounded-2xl border border-[#1e3a5f]/6 bg-white/40 animate-pulse h-40"
                    />
                  ))}
                </div>
              ) : upcoming.length > 0 ? (
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {upcoming.map((event, i) => (
                    <motion.div
                      key={event.id}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.05 }}
                    >
                      <EventCard event={event} />
                    </motion.div>
                  ))}
                </div>
              ) : (
                <div className="p-8 rounded-2xl border border-dashed border-[#1e3a5f]/15 text-center">
                  <p className="text-[#1e3a5f]/40 text-sm">
                    No upcoming events at this time.
                  </p>
                </div>
              )}
            </div>

            <PastEventsArchive events={past} />
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}