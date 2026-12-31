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

const types = ["Full-time", "Part-time", "Seasonal", "Temporary"];

const empty = {
  title: "",
  employment_type: "Full-time",
  description: "",
  application_instructions: "",
  deadline: "",
  contact_info: "",
  status: "open",
};

export default function JobFormDialog({ open, onOpenChange, editing, onSaved }) {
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
            employment_type: editing.employment_type || "Full-time",
            description: editing.description || "",
            application_instructions: editing.application_instructions || "",
            deadline: editing.deadline || "",
            contact_info: editing.contact_info || "",
            status: editing.status || "open",
          }
        : empty
    );
  }, [open, editing]);

  const set = (key, value) => setForm((f) => ({ ...f, [key]: value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    if (!form.title.trim()) return setError("Enter a job title.");

    setSaving(true);
    try {
      let fileFields = {};
      if (file) {
        const { file_uri } = await base44.integrations.Core.UploadPrivateFile({ file });
        fileFields = { application_file_uri: file_uri, application_file_name: file.name };
      }
      const payload = { ...form, title: form.title.trim(), ...fileFields };
      if (editing) await base44.entities.JobOpening.update(editing.id, payload);
      else await base44.entities.JobOpening.create(payload);
      toast({
        title: editing ? "Job opening updated" : "Job opening posted",
        description: form.status === "open" ? "It is now listed on the public employment page." : "Saved as " + form.status + ".",
      });
      onSaved();
      onOpenChange(false);
    } catch (err) {
      setError(err.message || "Could not save this job opening.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>{editing ? "Edit job opening" : "Post a job opening"}</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          {error && <div className="p-3 rounded-lg bg-red-50 text-red-700 text-sm">{error}</div>}

          <div className="space-y-2">
            <Label htmlFor="job-title">Job title</Label>
            <Input id="job-title" value={form.title} onChange={(e) => set("title", e.target.value)} placeholder="Maintenance Worker" />
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Employment type</Label>
              <Select value={form.employment_type} onValueChange={(v) => set("employment_type", v)}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {types.map((t) => (
                    <SelectItem key={t} value={t}>
                      {t}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="job-deadline">Application deadline</Label>
              <Input id="job-deadline" type="date" value={form.deadline} onChange={(e) => set("deadline", e.target.value)} />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="job-desc">Job description</Label>
            <Textarea id="job-desc" rows={4} value={form.description} onChange={(e) => set("description", e.target.value)} />
          </div>

          <div className="space-y-2">
            <Label htmlFor="job-instructions">Application instructions</Label>
            <Textarea
              id="job-instructions"
              rows={3}
              value={form.application_instructions}
              onChange={(e) => set("application_instructions", e.target.value)}
              placeholder="Submit an application to Village Hall, 313 East Main St, Plymouth, NE 68424."
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="job-contact">Contact information</Label>
            <Input
              id="job-contact"
              value={form.contact_info}
              onChange={(e) => set("contact_info", e.target.value)}
              placeholder="Village Clerk · (402) 656-3430"
            />
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Status</Label>
              <Select value={form.status} onValueChange={(v) => set("status", v)}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="open">Open</SelectItem>
                  <SelectItem value="filled">Filled</SelectItem>
                  <SelectItem value="closed">Closed</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="job-file">Application document (optional)</Label>
              <label className="flex items-center gap-2 px-3 py-2.5 rounded-lg border border-dashed border-[#1e3a5f]/20 bg-[#F8FAFC] cursor-pointer hover:border-[#2563eb] transition-colors">
                <Paperclip size={16} className="text-[#1e3a5f]/50" />
                <span className="text-sm text-[#1e3a5f]/60 truncate">
                  {file ? file.name : editing?.application_file_name || "Choose a PDF"}
                </span>
                <input
                  id="job-file"
                  type="file"
                  accept="application/pdf,.pdf"
                  className="hidden"
                  onChange={(e) => setFile(e.target.files?.[0] || null)}
                />
              </label>
            </div>
          </div>

          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button type="submit" disabled={saving}>
              {saving && <Loader2 size={16} className="mr-2 animate-spin" />}
              {editing ? "Save changes" : "Post opening"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}