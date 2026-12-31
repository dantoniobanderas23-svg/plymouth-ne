import React, { useState } from "react";
import { base44 } from "@/api/base44Client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Loader2 } from "lucide-react";

export default function ContentFormDialog({ record, onClose, onSaved }) {
  const [form, setForm] = useState({
    eyebrow: record.eyebrow || "",
    title: record.title || "",
    subtitle: record.subtitle || "",
    body: record.body || "",
    image_url: record.image_url || "",
  });
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const set = (field) => (e) => setForm((prev) => ({ ...prev, [field]: e.target.value }));

  const save = async (e) => {
    e.preventDefault();
    setError("");
    setSaving(true);
    try {
      await base44.entities.SiteContent.update(record.id, form);
      onSaved();
    } catch (err) {
      setError(err.message || "Could not save this section.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <Dialog open onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="font-heading text-xl">{record.label}</DialogTitle>
        </DialogHeader>

        <form onSubmit={save} className="space-y-4">
          <p className="text-xs text-[#1e3a5f]/50 bg-[#F1F5F9] rounded-lg px-3 py-2">
            Leave a field blank to keep the built-in text. Line breaks are kept, and a blank line starts a new paragraph.
          </p>

          <div>
            <Label className="mb-1.5 block text-xs uppercase tracking-wider text-[#1e3a5f]/50">Small label</Label>
            <Input value={form.eyebrow} onChange={set("eyebrow")} placeholder="e.g. Our Community" />
          </div>

          <div>
            <Label className="mb-1.5 block text-xs uppercase tracking-wider text-[#1e3a5f]/50">Heading</Label>
            <Textarea value={form.title} onChange={set("title")} rows={2} />
          </div>

          <div>
            <Label className="mb-1.5 block text-xs uppercase tracking-wider text-[#1e3a5f]/50">Subheading</Label>
            <Textarea value={form.subtitle} onChange={set("subtitle")} rows={3} />
          </div>

          <div>
            <Label className="mb-1.5 block text-xs uppercase tracking-wider text-[#1e3a5f]/50">Body text</Label>
            <Textarea value={form.body} onChange={set("body")} rows={6} />
          </div>

          <div>
            <Label className="mb-1.5 block text-xs uppercase tracking-wider text-[#1e3a5f]/50">Image URL</Label>
            <Input value={form.image_url} onChange={set("image_url")} placeholder="https://..." />
          </div>

          {error && <p className="text-sm text-red-600">{error}</p>}

          <DialogFooter>
            <Button type="button" variant="outline" onClick={onClose} disabled={saving}>
              Cancel
            </Button>
            <Button type="submit" disabled={saving}>
              {saving && <Loader2 size={16} className="animate-spin" />}
              Save changes
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}