import React, { useEffect, useState } from "react";
import { base44 } from "@/api/base44Client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { useToast } from "@/components/ui/use-toast";
import { Loader2, Paperclip } from "lucide-react";

const empty = { title: "", meeting_date: "", description: "", status: "draft" };

export default function DocumentFormDialog({ open, onOpenChange, type, editing, onSaved }) {
  const { toast } = useToast();
  const [form, setForm] = useState(empty);
  const [file, setFile] = useState(null);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!open) return;
    setError("");
    setFile(null);
    setForm(
      editing
        ? {
            title: editing.title || "",
            meeting_date: editing.meeting_date || "",
            description: editing.description || "",
            status: editing.status || "draft",
          }
        : empty
    );
  }, [open, editing]);

  const set = (key, value) => setForm((f) => ({ ...f, [key]: value }));
  const label = type === "agenda" ? "Agenda" : "Minutes";

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    if (!form.title.trim()) return setError("Enter a meeting title.");
    if (!form.meeting_date) return setError("Choose the meeting date.");
    if (!file && !editing?.file_uri) return setError("Attach the PDF document.");

    setSaving(true);
    try {
      let fileFields = {};
      if (file) {
        const { file_uri } = await base44.integrations.Core.UploadPrivateFile({ file });
        fileFields = { file_uri, file_name: file.name };
      }
      const payload = { ...form, title: form.title.trim(), document_type: type, ...fileFields };
      if (editing) await base44.entities.MeetingDocument.update(editing.id, payload);
      else await base44.entities.MeetingDocument.create(payload);
      toast({
        title: editing ? `${label} updated` : `${label} saved`,
        description: form.status === "published" ? "It is now visible on the public website." : "Saved as a draft, not visible to the public.",
      });
      onSaved();
      onOpenChange(false);
    } catch (err) {
      setError(err.message || "Could not save this document.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-lg">
        <DialogHeader>
          <DialogTitle>{editing ? `Edit ${label}` : `Add ${label}`}</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          {error && <div className="p-3 rounded-lg bg-red-50 text-red-700 text-sm">{error}</div>}

          <div className="space-y-2">
            <Label htmlFor="title">Meeting title</Label>
            <Input
              id="title"
              value={form.title}
              onChange={(e) => set("title", e.target.value)}
              placeholder="Village Board Meeting"
            />
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="meeting_date">Meeting date</Label>
              <Input
                id="meeting_date"
                type="date"
                value={form.meeting_date}
                onChange={(e) => set("meeting_date", e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label>Status</Label>
              <Select value={form.status} onValueChange={(v) => set("status", v)}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="draft">Draft</SelectItem>
                  <SelectItem value="published">Published</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="description">Description (optional)</Label>
            <Textarea
              id="description"
              value={form.description}
              onChange={(e) => set("description", e.target.value)}
              rows={3}
              placeholder="A short note about this meeting"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="doc-file">PDF document</Label>
            <label className="flex items-center gap-2 px-3 py-2.5 rounded-lg border border-dashed border-[#1e3a5f]/20 bg-[#F8FAFC] cursor-pointer hover:border-[#2563eb] transition-colors">
              <Paperclip size={16} className="text-[#1e3a5f]/50" />
              <span className="text-sm text-[#1e3a5f]/60 truncate">
                {file ? file.name : editing?.file_name || "Choose a PDF file"}
              </span>
              <input
                id="doc-file"
                type="file"
                accept="application/pdf,.pdf"
                className="hidden"
                onChange={(e) => setFile(e.target.files?.[0] || null)}
              />
            </label>
            {editing?.file_uri && !file && (
              <p className="text-xs text-[#1e3a5f]/40">Leave empty to keep the current document.</p>
            )}
          </div>

          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button type="submit" disabled={saving}>
              {saving && <Loader2 size={16} className="mr-2 animate-spin" />}
              {editing ? "Save changes" : `Save ${label.toLowerCase()}`}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}