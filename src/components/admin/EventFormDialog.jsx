import React, { useEffect, useState } from "react";
import { base44 } from "@/api/base44Client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { useToast } from "@/components/ui/use-toast";
import { Loader2, ImagePlus } from "lucide-react";

const categories = ["Board Meeting", "Community Event", "Public Hearing", "Holiday", "Utility", "Recreation", "Other"];

const empty = {
  title: "",
  date: "",
  start_time: "",
  end_time: "",
  location: "",
  category: "Community Event",
  description: "",
  contact_info: "",
  status: "published",
};

const to24 = (t) => {
  if (!t) return "";
  if (/^\d{2}:\d{2}$/.test(t)) return t;
  const m = t.match(/^(\d{1,2}):(\d{2})\s*(AM|PM)$/i);
  if (!m) return "";
  let h = parseInt(m[1], 10) % 12;
  if (m[3].toUpperCase() === "PM") h += 12;
  return `${String(h).padStart(2, "0")}:${m[2]}`;
};

const to12 = (t) => {
  if (!t) return "";
  if (/AM|PM/i.test(t)) return t;
  const [hStr, mins] = t.split(":");
  let h = parseInt(hStr, 10);
  const suffix = h >= 12 ? "PM" : "AM";
  h = h % 12 || 12;
  return `${h}:${mins} ${suffix}`;
};

export default function EventFormDialog({ open, onOpenChange, editing, onSaved }) {
  const { toast } = useToast();
  const [form, setForm] = useState(empty);
  const [imageFile, setImageFile] = useState(null);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!open) return;
    setError("");
    setImageFile(null);
    setForm(
      editing
        ? {
            title: editing.title || "",
            date: editing.date || "",
            start_time: to24(editing.start_time),
            end_time: to24(editing.end_time),
            location: editing.location || "",
            category: editing.category || "Community Event",
            description: editing.description || "",
            contact_info: editing.contact_info || "",
            status: editing.status || "published",
          }
        : empty
    );
  }, [open, editing]);

  const set = (key, value) => setForm((f) => ({ ...f, [key]: value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    if (!form.title.trim()) return setError("Enter an event title.");
    if (!form.date) return setError("Choose the event date.");

    setSaving(true);
    try {
      let image_url = editing?.image_url || "";
      if (imageFile) {
        const uploaded = await base44.integrations.Core.UploadPublicFile({ file: imageFile });
        image_url = uploaded.file_url;
      }
      const payload = {
        ...form,
        title: form.title.trim(),
        start_time: to12(form.start_time),
        end_time: to12(form.end_time),
        image_url,
      };
      if (editing) await base44.entities.Event.update(editing.id, payload);
      else await base44.entities.Event.create(payload);
      toast({
        title: editing ? "Event updated" : "Event created",
        description: form.status === "published" ? "It is now on the public events calendar." : "Saved as a draft.",
      });
      onSaved();
      onOpenChange(false);
    } catch (err) {
      setError(err.message || "Could not save this event.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>{editing ? "Edit event" : "Create event"}</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          {error && <div className="p-3 rounded-lg bg-red-50 text-red-700 text-sm">{error}</div>}

          <div className="space-y-2">
            <Label htmlFor="ev-title">Event title</Label>
            <Input id="ev-title" value={form.title} onChange={(e) => set("title", e.target.value)} placeholder="Fall Festival" />
          </div>

          <div className="grid sm:grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label htmlFor="ev-date">Date</Label>
              <Input id="ev-date" type="date" value={form.date} onChange={(e) => set("date", e.target.value)} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="ev-start">Start time</Label>
              <Input id="ev-start" type="time" value={form.start_time} onChange={(e) => set("start_time", e.target.value)} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="ev-end">End time</Label>
              <Input id="ev-end" type="time" value={form.end_time} onChange={(e) => set("end_time", e.target.value)} />
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="ev-location">Location</Label>
              <Input id="ev-location" value={form.location} onChange={(e) => set("location", e.target.value)} placeholder="East Park" />
            </div>
            <div className="space-y-2">
              <Label>Category</Label>
              <Select value={form.category} onValueChange={(v) => set("category", v)}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {categories.map((c) => (
                    <SelectItem key={c} value={c}>
                      {c}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="ev-desc">Description</Label>
            <Textarea id="ev-desc" rows={3} value={form.description} onChange={(e) => set("description", e.target.value)} />
          </div>

          <div className="space-y-2">
            <Label htmlFor="ev-contact">Contact information (optional)</Label>
            <Input
              id="ev-contact"
              value={form.contact_info}
              onChange={(e) => set("contact_info", e.target.value)}
              placeholder="Village Hall · (402) 656-3430"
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
                  <SelectItem value="draft">Draft</SelectItem>
                  <SelectItem value="published">Published</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="ev-image">Event image (optional)</Label>
              <label className="flex items-center gap-2 px-3 py-2.5 rounded-lg border border-dashed border-[#1e3a5f]/20 bg-[#F8FAFC] cursor-pointer hover:border-[#2563eb] transition-colors">
                <ImagePlus size={16} className="text-[#1e3a5f]/50" />
                <span className="text-sm text-[#1e3a5f]/60 truncate">
                  {imageFile ? imageFile.name : editing?.image_url ? "Replace image" : "Choose an image"}
                </span>
                <input
                  id="ev-image"
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => setImageFile(e.target.files?.[0] || null)}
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
              {editing ? "Save changes" : "Create event"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}