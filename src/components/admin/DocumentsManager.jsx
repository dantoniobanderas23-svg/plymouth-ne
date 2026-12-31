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
import { useToast } from "@/components/ui/use-toast";
import StatusBadge from "@/components/admin/StatusBadge";
import DocumentFormDialog from "@/components/admin/DocumentFormDialog";
import { openPrivateFile } from "@/lib/adminFiles";
import { Plus, Pencil, Trash2, Eye, FileText } from "lucide-react";

export default function DocumentsManager({ type, title, subtitle }) {
  const { toast } = useToast();
  const [searchParams, setSearchParams] = useSearchParams();
  const [docs, setDocs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editing, setEditing] = useState(null);

  const label = type === "agenda" ? "Agenda" : "Minutes";

  const load = async () => {
    setLoading(true);
    try {
      const page = await base44.entities.MeetingDocument.filter(
        { document_type: type },
        { sort: "-meeting_date", limit: 200 }
      );
      setDocs(page.items || []);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, [type]);

  useEffect(() => {
    if (searchParams.get("new")) {
      setEditing(null);
      setDialogOpen(true);
      setSearchParams({}, { replace: true });
    }
  }, [searchParams]);

  const remove = async (doc) => {
    try {
      await base44.entities.MeetingDocument.delete(doc.id);
      setDocs((prev) => prev.filter((d) => d.id !== doc.id));
      toast({ title: `${label} deleted` });
    } catch (err) {
      toast({ title: "Could not delete", description: err.message, variant: "destructive" });
    }
  };

  const years = Array.from(
    new Set(docs.map((d) => (d.meeting_date ? String(d.meeting_date).slice(0, 4) : "Undated")))
  ).sort((a, b) => b.localeCompare(a));

  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
        <div>
          <h1 className="font-heading text-2xl lg:text-3xl font-bold text-[#1e3a5f]">{title}</h1>
          <p className="text-[#1e3a5f]/55 mt-1 max-w-xl">{subtitle}</p>
        </div>
        <Button
          onClick={() => {
            setEditing(null);
            setDialogOpen(true);
          }}
        >
          <Plus size={16} className="mr-2" />
          Add {label}
        </Button>
      </div>

      {loading ? (
        <div className="space-y-3">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-20 rounded-xl bg-white border border-[#1e3a5f]/6 animate-pulse" />
          ))}
        </div>
      ) : docs.length === 0 ? (
        <div className="bg-white rounded-2xl border border-dashed border-[#1e3a5f]/15 p-12 text-center">
          <FileText size={36} className="mx-auto text-[#1e3a5f]/15 mb-3" />
          <p className="font-medium text-[#1e3a5f]">No {label.toLowerCase()} records yet</p>
          <p className="text-sm text-[#1e3a5f]/50 mt-1">
            Add the first one and it will appear on the public website once published.
          </p>
        </div>
      ) : (
        <div className="space-y-8">
          {years.map((year) => (
            <div key={year}>
              <h2 className="font-heading text-lg font-bold text-[#1e3a5f] mb-3">{year}</h2>
              <div className="bg-white rounded-2xl border border-[#1e3a5f]/8 divide-y divide-[#1e3a5f]/6 overflow-hidden">
                {docs
                  .filter((d) => (d.meeting_date ? String(d.meeting_date).slice(0, 4) : "Undated") === year)
                  .map((doc) => (
                    <div key={doc.id} className="flex flex-col sm:flex-row sm:items-center gap-3 p-4">
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="font-medium text-sm text-[#1e3a5f]">{doc.title}</span>
                          <StatusBadge status={doc.status} />
                        </div>
                        <p className="text-xs text-[#1e3a5f]/45 mt-1">
                          {doc.meeting_date ? format(new Date(doc.meeting_date), "MMMM d, yyyy") : "No date"}
                          {doc.file_name ? ` · ${doc.file_name}` : ""}
                        </p>
                        {doc.description && (
                          <p className="text-xs text-[#1e3a5f]/50 mt-1 line-clamp-2">{doc.description}</p>
                        )}
                      </div>
                      <div className="flex items-center gap-1 flex-shrink-0">
                        <Button variant="ghost" size="sm" onClick={() => openPrivateFile(doc.file_uri)}>
                          <Eye size={15} className="mr-1.5" />
                          View
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => {
                            setEditing(doc);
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
                              <AlertDialogTitle>Delete this {label.toLowerCase()}?</AlertDialogTitle>
                              <AlertDialogDescription>
                                “{doc.title}” will be removed from the website. This cannot be undone.
                              </AlertDialogDescription>
                            </AlertDialogHeader>
                            <AlertDialogFooter>
                              <AlertDialogCancel>Cancel</AlertDialogCancel>
                              <AlertDialogAction onClick={() => remove(doc)}>Delete</AlertDialogAction>
                            </AlertDialogFooter>
                          </AlertDialogContent>
                        </AlertDialog>
                      </div>
                    </div>
                  ))}
              </div>
            </div>
          ))}
        </div>
      )}

      <DocumentFormDialog
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        type={type}
        editing={editing}
        onSaved={load}
      />
    </div>
  );
}