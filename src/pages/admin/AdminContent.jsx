import React, { useEffect, useState } from "react";
import { base44 } from "@/api/base44Client";
import { Button } from "@/components/ui/button";
import { useToast } from "@/components/ui/use-toast";
import { Loader2, Pencil, Globe } from "lucide-react";
import ContentFormDialog from "@/components/admin/ContentFormDialog";
import { refreshSiteContent } from "@/hooks/useSiteContent";

const PAGE_ORDER = [
  "Home",
  "Community",
  "Government",
  "Utilities",
  "Businesses",
  "Events",
  "Forms",
  "Contact",
  "Employment",
  "Site-wide",
];

const preview = (record) =>
  (record.title || record.subtitle || record.body || record.image_url || "No text yet")
    .replace(/\n+/g, " ")
    .slice(0, 110);

export default function AdminContent() {
  const { toast } = useToast();
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(null);

  const load = async () => {
    setLoading(true);
    try {
      const page = await base44.entities.SiteContent.list({ sort: "order", limit: 200 });
      setRecords(page.items || []);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const handleSaved = () => {
    setEditing(null);
    refreshSiteContent();
    load();
    toast({ title: "Website updated", description: "Your change is live on the public site." });
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-24 text-[#1e3a5f]/40">
        <Loader2 className="animate-spin" />
      </div>
    );
  }

  const groups = PAGE_ORDER.map((page) => ({
    page,
    items: records.filter((record) => record.page === page),
  })).filter((group) => group.items.length);

  return (
    <div>
      <div className="mb-8">
        <h1 className="font-heading text-2xl lg:text-3xl font-bold text-[#1e3a5f]">Website Content</h1>
        <p className="text-[#1e3a5f]/55 mt-1">
          Edit the words and photos on every page of the public site. Changes appear immediately.
        </p>
      </div>

      {groups.length === 0 ? (
        <div className="bg-white rounded-2xl border border-[#1e3a5f]/8 p-10 text-center">
          <Globe size={28} className="mx-auto text-[#1e3a5f]/25 mb-3" />
          <p className="text-sm text-[#1e3a5f]/50">No editable sections yet.</p>
        </div>
      ) : (
        <div className="space-y-8">
          {groups.map((group) => (
            <section key={group.page}>
              <h2 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#1e3a5f]/40 mb-3">
                {group.page}
              </h2>
              <div className="grid sm:grid-cols-2 gap-4">
                {group.items.map((record) => (
                  <div
                    key={record.id}
                    className="bg-white rounded-2xl border border-[#1e3a5f]/8 p-5 flex flex-col gap-3"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="font-heading font-semibold text-[#1e3a5f]">{record.label}</h3>
                      <Button size="sm" variant="outline" onClick={() => setEditing(record)}>
                        <Pencil size={14} />
                        Edit
                      </Button>
                    </div>
                    <p className="text-sm text-[#1e3a5f]/50 line-clamp-3">{preview(record)}</p>
                  </div>
                ))}
              </div>
            </section>
          ))}
        </div>
      )}

      {editing && (
        <ContentFormDialog record={editing} onClose={() => setEditing(null)} onSaved={handleSaved} />
      )}
    </div>
  );
}