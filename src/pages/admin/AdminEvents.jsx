import React, { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { format, isBefore, startOfDay } from "date-fns";
import { base44 } from "@/api/base44Client";
import { Button } from "@/components/ui/button";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { useToast } from "@/components/ui/use-toast";
import StatusBadge from "@/components/admin/StatusBadge";
import EventFormDialog from "@/components/admin/EventFormDialog";
import { parseEventDate } from "@/lib/eventDate";
import { Plus, Pencil, Trash2, CalendarDays, MapPin, Clock } from "lucide-react";

export default function AdminEvents() {
  const { toast } = useToast();
  const [searchParams, setSearchParams] = useSearchParams();
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editing, setEditing] = useState(null);

  const load = async () => {
    setLoading(true);
    try {
      const page = await base44.entities.Event.filter({}, { sort: "-date", limit: 300 });
      setEvents(page.items || []);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  useEffect(() => {
    if (searchParams.get("new")) {
      setEditing(null);
      setDialogOpen(true);
      setSearchParams({}, { replace: true });
    }
  }, [searchParams]);

  const remove = async (event) => {
    try {
      await base44.entities.Event.delete(event.id);
      setEvents((prev) => prev.filter((e) => e.id !== event.id));
      toast({ title: "Event deleted" });
    } catch (err) {
      toast({ title: "Could not delete", description: err.message, variant: "destructive" });
    }
  };

  const today = startOfDay(new Date());
  const upcoming = events
    .filter((e) => e.date && !isBefore(parseEventDate(e.date), today))
    .sort((a, b) => parseEventDate(a.date) - parseEventDate(b.date));
  const past = events.filter((e) => e.date && isBefore(parseEventDate(e.date), today));

  const renderRow = (event) => (
    <div key={event.id} className="flex flex-col sm:flex-row sm:items-center gap-3 p-4">
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 flex-wrap">
          <span className="font-medium text-sm text-[#1e3a5f]">{event.title}</span>
          <StatusBadge status={event.status} />
          <span className="text-[10px] uppercase tracking-wide text-[#1e3a5f]/40">{event.category}</span>
        </div>
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mt-1 text-xs text-[#1e3a5f]/45">
          <span className="flex items-center gap-1">
            <CalendarDays size={12} />
            {event.date ? format(parseEventDate(event.date), "MMM d, yyyy") : "No date"}
          </span>
          {event.start_time && (
            <span className="flex items-center gap-1">
              <Clock size={12} />
              {event.start_time}
              {event.end_time ? ` – ${event.end_time}` : ""}
            </span>
          )}
          {event.location && (
            <span className="flex items-center gap-1">
              <MapPin size={12} />
              {event.location}
            </span>
          )}
        </div>
      </div>
      <div className="flex items-center gap-1 flex-shrink-0">
        <Button
          variant="ghost"
          size="sm"
          onClick={() => {
            setEditing(event);
            setDialogOpen(true);
          }}
        >
          <Pencil size={15} className="mr-1.5" />
          Edit
        </Button>
        <AlertDialog>
          <AlertDialogTrigger asChild>
            <Button variant="ghost" size="sm" className="text-red-600 hover:text-red-700">
              <Trash2 size={15} />
            </Button>
          </AlertDialogTrigger>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Delete this event?</AlertDialogTitle>
              <AlertDialogDescription>
                “{event.title}” will be removed from the public calendar. This cannot be undone.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Cancel</AlertDialogCancel>
              <AlertDialogAction onClick={() => remove(event)}>Delete</AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </div>
    </div>
  );

  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
        <div>
          <h1 className="font-heading text-2xl lg:text-3xl font-bold text-[#1e3a5f]">Community Events</h1>
          <p className="text-[#1e3a5f]/55 mt-1 max-w-xl">
            Published events appear on the public calendar. Past events stay listed in the archive.
          </p>
        </div>
        <Button
          onClick={() => {
            setEditing(null);
            setDialogOpen(true);
          }}
        >
          <Plus size={16} className="mr-2" />
          Create Event
        </Button>
      </div>

      {loading ? (
        <div className="space-y-3">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-20 rounded-xl bg-white border border-[#1e3a5f]/6 animate-pulse" />
          ))}
        </div>
      ) : (
        <div className="space-y-8">
          <section>
            <h2 className="font-heading text-lg font-bold text-[#1e3a5f] mb-3">
              Upcoming & Today ({upcoming.length})
            </h2>
            {upcoming.length === 0 ? (
              <div className="bg-white rounded-2xl border border-dashed border-[#1e3a5f]/15 p-8 text-center text-sm text-[#1e3a5f]/45">
                No upcoming events. Create one to get started.
              </div>
            ) : (
              <div className="bg-white rounded-2xl border border-[#1e3a5f]/8 divide-y divide-[#1e3a5f]/6 overflow-hidden">
                {upcoming.map(renderRow)}
              </div>
            )}
          </section>

          {past.length > 0 && (
            <section>
              <h2 className="font-heading text-lg font-bold text-[#1e3a5f] mb-3">Past Events Archive ({past.length})</h2>
              <div className="bg-white rounded-2xl border border-[#1e3a5f]/8 divide-y divide-[#1e3a5f]/6 overflow-hidden">
                {past.map(renderRow)}
              </div>
            </section>
          )}
        </div>
      )}

      <EventFormDialog open={dialogOpen} onOpenChange={setDialogOpen} editing={editing} onSaved={load} />
    </div>
  );
}