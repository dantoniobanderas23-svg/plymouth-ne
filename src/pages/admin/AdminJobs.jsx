import React, { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { format } from "date-fns";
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
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/components/ui/use-toast";
import StatusBadge from "@/components/admin/StatusBadge";
import JobFormDialog from "@/components/admin/JobFormDialog";
import { Plus, Pencil, Trash2, Briefcase, CalendarClock, Paperclip } from "lucide-react";

export default function AdminJobs() {
  const { toast } = useToast();
  const [searchParams, setSearchParams] = useSearchParams();
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editing, setEditing] = useState(null);

  const load = async () => {
    setLoading(true);
    try {
      const page = await base44.entities.JobOpening.filter({}, { sort: "-created_date", limit: 200 });
      setJobs(page.items || []);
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

  const setStatus = async (job, status) => {
    try {
      await base44.entities.JobOpening.update(job.id, { status });
      setJobs((prev) => prev.map((j) => (j.id === job.id ? { ...j, status } : j)));
      toast({ title: "Status updated", description: `${job.title} is now ${status}.` });
    } catch (err) {
      toast({ title: "Could not update status", description: err.message, variant: "destructive" });
    }
  };

  const remove = async (job) => {
    try {
      await base44.entities.JobOpening.delete(job.id);
      setJobs((prev) => prev.filter((j) => j.id !== job.id));
      toast({ title: "Job opening deleted" });
    } catch (err) {
      toast({ title: "Could not delete", description: err.message, variant: "destructive" });
    }
  };

  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
        <div>
          <h1 className="font-heading text-2xl lg:text-3xl font-bold text-[#1e3a5f]">Job Openings</h1>
          <p className="text-[#1e3a5f]/55 mt-1 max-w-xl">
            Open positions appear on the public employment page. Mark a position filled or closed when it is no longer available.
          </p>
        </div>
        <Button
          onClick={() => {
            setEditing(null);
            setDialogOpen(true);
          }}
        >
          <Plus size={16} className="mr-2" />
          Post Opening
        </Button>
      </div>

      {loading ? (
        <div className="space-y-3">
          {[1, 2].map((i) => (
            <div key={i} className="h-24 rounded-xl bg-white border border-[#1e3a5f]/6 animate-pulse" />
          ))}
        </div>
      ) : jobs.length === 0 ? (
        <div className="bg-white rounded-2xl border border-dashed border-[#1e3a5f]/15 p-12 text-center">
          <Briefcase size={36} className="mx-auto text-[#1e3a5f]/15 mb-3" />
          <p className="font-medium text-[#1e3a5f]">No job openings yet</p>
          <p className="text-sm text-[#1e3a5f]/50 mt-1">Post an opening and it will appear on the public employment page.</p>
        </div>
      ) : (
        <div className="bg-white rounded-2xl border border-[#1e3a5f]/8 divide-y divide-[#1e3a5f]/6 overflow-hidden">
          {jobs.map((job) => (
            <div key={job.id} className="flex flex-col lg:flex-row lg:items-center gap-3 p-4">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="font-medium text-sm text-[#1e3a5f]">{job.title}</span>
                  <StatusBadge status={job.status} />
                  <span className="text-[10px] uppercase tracking-wide text-[#1e3a5f]/40">{job.employment_type}</span>
                </div>
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mt-1 text-xs text-[#1e3a5f]/45">
                  {job.deadline && (
                    <span className="flex items-center gap-1">
                      <CalendarClock size={12} />
                      Apply by {format(new Date(job.deadline), "MMM d, yyyy")}
                    </span>
                  )}
                  {job.application_file_name && (
                    <span className="flex items-center gap-1">
                      <Paperclip size={12} />
                      {job.application_file_name}
                    </span>
                  )}
                </div>
              </div>
              <div className="flex items-center gap-2 flex-shrink-0">
                <Select value={job.status} onValueChange={(v) => setStatus(job, v)}>
                  <SelectTrigger className="h-9 w-[120px] text-xs">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="open">Open</SelectItem>
                    <SelectItem value="filled">Filled</SelectItem>
                    <SelectItem value="closed">Closed</SelectItem>
                  </SelectContent>
                </Select>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => {
                    setEditing(job);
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
                      <AlertDialogTitle>Delete this job opening?</AlertDialogTitle>
                      <AlertDialogDescription>
                        “{job.title}” will be removed permanently. To keep the record, mark it filled or closed instead.
                      </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                      <AlertDialogCancel>Cancel</AlertDialogCancel>
                      <AlertDialogAction onClick={() => remove(job)}>Delete</AlertDialogAction>
                    </AlertDialogFooter>
                  </AlertDialogContent>
                </AlertDialog>
              </div>
            </div>
          ))}
        </div>
      )}

      <JobFormDialog open={dialogOpen} onOpenChange={setDialogOpen} editing={editing} onSaved={load} />
    </div>
  );
}