import React, { useEffect, useState } from "react";
import { format } from "date-fns";
import { base44 } from "@/api/base44Client";
import Navbar from "@/components/plymouth/Navbar";
import Footer from "@/components/plymouth/Footer";
import PageHeader from "@/components/plymouth/PageHeader";
import { openPrivateFile } from "@/lib/adminFiles";
import { useToast } from "@/components/ui/use-toast";
import { Briefcase, CalendarClock, Download, Mail } from "lucide-react";

export default function Employment() {
  const { toast } = useToast();
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const page = await base44.entities.JobOpening.filter(
          { status: "open" },
          { sort: "-created_date", limit: 50 }
        );
        setJobs(page.items || []);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  const download = async (job) => {
    try {
      await openPrivateFile(job.application_file_uri);
    } catch (err) {
      toast({ title: "Could not open the document", description: err.message, variant: "destructive" });
    }
  };

  return (
    <div className="bg-[#F8FAFC] text-[#1e3a5f] min-h-screen">
      <Navbar />
      <main className="pt-16 lg:pt-20">
        <PageHeader
          contentKey="employment"
          eyebrow="Employment"
          title="Work for the Village of Plymouth"
          subtitle="Current openings with the Village of Plymouth, Jefferson County, Nebraska."
        />

        <section className="py-16 lg:py-24 relative">
          <div className="plat-grid absolute inset-0 pointer-events-none" />
          <div className="relative max-w-5xl mx-auto px-[4vw] lg:px-[8vw]">
            {loading ? (
              <div className="space-y-4">
                {[1, 2].map((i) => (
                  <div key={i} className="h-40 rounded-2xl bg-white/50 border border-[#1e3a5f]/6 animate-pulse" />
                ))}
              </div>
            ) : jobs.length === 0 ? (
              <div className="bg-white/60 rounded-2xl border border-dashed border-[#1e3a5f]/15 p-12 text-center">
                <Briefcase size={36} className="mx-auto text-[#1e3a5f]/15 mb-3" />
                <p className="font-heading font-semibold text-[#1e3a5f] mb-1">No open positions right now</p>
                <p className="text-sm text-[#1e3a5f]/45">
                  Check back soon, or contact Village Office at (402) 656-3430 for opportunities.
                </p>
              </div>
            ) : (
              <div className="space-y-5">
                {jobs.map((job) => (
                  <div
                    key={job.id}
                    className="bg-white/70 rounded-2xl border border-[#1e3a5f]/6 p-6 lg:p-8 hover:shadow-md hover:shadow-[#2563eb]/8 transition-all"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
                      <h2 className="font-heading text-xl lg:text-2xl font-bold text-[#1e3a5f]">{job.title}</h2>
                      {job.employment_type && (
                        <span className="text-[10px] font-semibold uppercase tracking-wide px-2.5 py-1 rounded-full bg-[#2563eb]/10 text-[#1d4ed8] border border-[#2563eb]/20">
                          {job.employment_type}
                        </span>
                      )}
                    </div>

                    {job.deadline && (
                      <p className="flex items-center gap-1.5 text-xs text-[#1e3a5f]/50 mb-3">
                        <CalendarClock size={14} />
                        Applications due {format(new Date(job.deadline), "MMMM d, yyyy")}
                      </p>
                    )}

                    {job.description && (
                      <p className="text-[#1e3a5f]/65 leading-relaxed whitespace-pre-line mb-4">{job.description}</p>
                    )}

                    {job.application_instructions && (
                      <div className="rounded-xl bg-[#F1F5F9] border border-[#1e3a5f]/6 p-4 mb-4">
                        <p className="text-[10px] font-semibold uppercase tracking-[0.15em] text-[#1e3a5f]/40 mb-1">
                          How to apply
                        </p>
                        <p className="text-sm text-[#1e3a5f]/70 leading-relaxed whitespace-pre-line">
                          {job.application_instructions}
                        </p>
                      </div>
                    )}

                    <div className="flex flex-wrap items-center gap-3">
                      {job.application_file_uri && (
                        <button
                          onClick={() => download(job)}
                          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#2563eb] text-white text-sm font-semibold hover:bg-[#1e40af] transition-colors"
                        >
                          <Download size={15} />
                          Download application
                        </button>
                      )}
                      {job.contact_info && (
                        <span className="inline-flex items-center gap-1.5 text-sm text-[#1e3a5f]/55">
                          <Mail size={14} />
                          {job.contact_info}
                        </span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}