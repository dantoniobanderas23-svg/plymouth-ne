import React from "react";
import { Link } from "react-router-dom";
import { Users, Building2, Droplets, Trees, FileText, ArrowRight, Compass } from "lucide-react";
import { useSiteContent } from "@/hooks/useSiteContent";

const sections = [
  {
    icon: Users,
    title: "Community",
    desc: "Parks, worship, schools, fire & rescue, and housing — everything that makes Plymouth home.",
    path: "/community",
    accent: "#475569",
  },
  {
    icon: Building2,
    title: "Government",
    desc: "Meet your Village Board, view meeting schedules, committees, and village staff.",
    path: "/government",
    accent: "#2563eb",
  },
  {
    icon: Droplets,
    title: "Utilities",
    desc: "Water, sewer, sanitation rates, trash pickup, recycling, and other service providers.",
    path: "/utilities",
    accent: "#1e3a5f",
  },
  {
    icon: Trees,
    title: "Businesses",
    desc: "Support local — a directory of Plymouth's shops, services, and farms.",
    path: "/businesses",
    accent: "#475569",
  },
  {
    icon: FileText,
    title: "Forms",
    desc: "Download village forms — utility applications, permits, licenses, and more.",
    path: "/forms",
    accent: "#2563eb",
  },
];

export default function ExploreSection() {
  const { get } = useSiteContent();
  const copy = get("home_explore");

  return (
    <section className="py-24 lg:py-32 relative">
      <div className="plat-grid absolute inset-0 pointer-events-none" />
      <div className="relative max-w-7xl mx-auto px-[4vw] lg:px-[8vw]">
        <div className="max-w-2xl mb-16">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-xl bg-[#475569]/10 flex items-center justify-center">
              <Compass size={20} className="text-[#475569]" />
            </div>
            <span className="text-[#475569] font-semibold tracking-[0.2em] uppercase text-2xl lg:text-3xl">
              {copy?.eyebrow || "Explore Our Village"}
            </span>
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-[#1e3a5f] tracking-tight mb-4 whitespace-pre-line">
            {copy?.title || "Everything Plymouth Offers"}
          </h2>
          <p className="text-[#1e3a5f]/60 text-base lg:text-lg leading-relaxed whitespace-pre-line">
            {copy?.subtitle ||
              "Utility, governance, community, and forms — everything Plymouth offers its residents, organized and easy to find."}
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {sections.map((section, i) => (
            <Link
              key={section.title}
              to={section.path}
              className="block h-full p-6 rounded-2xl border border-[#1e3a5f]/6 bg-white/50 hover:bg-white hover:shadow-xl hover:shadow-[#2563eb]/8 transition-all duration-300 group"
            >
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center mb-5"
                style={{ backgroundColor: `${section.accent}15` }}
              >
                <section.icon size={22} style={{ color: section.accent }} />
              </div>
              <h3 className="font-heading font-semibold text-[#1e3a5f] text-lg mb-2">
                {section.title}
              </h3>
              <p className="text-[#1e3a5f]/55 text-sm leading-relaxed mb-4">
                {section.desc}
              </p>
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#2563eb] group-hover:gap-2.5 transition-all">
                Explore
                <ArrowRight size={14} />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}