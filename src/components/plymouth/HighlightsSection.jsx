import React from "react";
import { motion } from "framer-motion";
import { MapPin, Users, Landmark, Phone, ArrowRight, PlayCircle } from "lucide-react";
import { Link } from "react-router-dom";
import { useSiteContent, useSiteContact, paragraphs } from "@/hooks/useSiteContent";

const FARMLAND_IMG = "https://media.base44.com/images/public/6a42d4792fba96a6b80eb92d/625ed6ed8_PlymouthArialPicture2.jpg";

export default function HighlightsSection() {
  const { get } = useSiteContent();
  const contact = useSiteContact();
  const about = get("home_about");

  const titleLines = (about?.title || "Rooted in the\nNebraska Prairie")
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);
  const aboutParagraphs = paragraphs(about?.body, [
    "Nestled in Jefferson County, the Village of Plymouth has stood as a testament to the spirit of the Great Plains since 1871. What began as a small agricultural settlement has grown into a close-knit community where neighbors still know each other by name.",
    "Plymouth's economy is rooted in agriculture, with surrounding farmland producing corn, soybeans, and wheat. The village maintains its rural character while providing essential services — clean water, maintained roads, and a safe, caring community for families.",
  ]);
  const aboutImage = about?.image_url || FARMLAND_IMG;

  const facts = [
    { icon: MapPin, label: "Location", value: "Jefferson County, NE" },
    { icon: Users, label: "Governance", value: "5 elected trustees" },
    { icon: Landmark, label: "Founded", value: "1871" },
    { icon: Phone, label: "Village Hall", value: contact.phone },
  ];

  return (
    <section className="py-24 lg:py-32 relative overflow-hidden">
      <div className="plat-grid absolute inset-0 pointer-events-none" />
      <div className="relative max-w-7xl mx-auto px-[4vw] lg:px-[8vw]">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div className="relative">
            <div className="rounded-2xl overflow-hidden">
              <img
                src={aboutImage}
                alt="Aerial view of Nebraska farmland near Plymouth"
                className="w-full h-[400px] lg:h-[480px] object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -right-4 lg:-right-8 bg-[#1e3a5f] text-[#F8FAFC] rounded-2xl p-6 shadow-xl max-w-[200px]">
              <span className="font-heading text-3xl font-bold text-[#60a5fa]">68424</span>
              <p className="text-sm text-[#F8FAFC]/60 mt-1">Plymouth, Nebraska</p>
            </div>
          </div>

          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-[#475569]/10 flex items-center justify-center">
                <MapPin size={20} className="text-[#475569]" />
              </div>
              <span className="text-[#475569] font-semibold tracking-[0.2em] uppercase text-2xl lg:text-3xl">
                {about?.eyebrow || "About Plymouth"}
              </span>
            </div>
            <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-[#1e3a5f] tracking-tight mb-6">
              {titleLines[0]}
              {titleLines.length > 1 && (
                <>
                  <br />
                  <span className="text-[#2563eb]">{titleLines.slice(1).join(" ")}</span>
                </>
              )}
            </h2>
            <div className="space-y-4 text-[#1e3a5f]/65 text-base leading-relaxed mb-10">
              {aboutParagraphs.map((text, i) => (
                <p key={i} className="whitespace-pre-line">
                  {text}
                </p>
              ))}
            </div>

            <div className="grid grid-cols-2 gap-4 mb-8">
              {facts.map((fact) => (
                <div key={fact.label} className="p-4 rounded-xl border border-[#1e3a5f]/6 bg-white/50">
                  <fact.icon size={20} className="text-[#475569] mb-2" />
                  <span className="text-xs text-[#1e3a5f]/40 uppercase tracking-wider block">
                    {fact.label}
                  </span>
                  <span className="font-heading font-semibold text-[#1e3a5f] text-sm mt-1 block">
                    {fact.value}
                  </span>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <Link
                to="/community"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#2563eb] text-white font-semibold text-sm hover:bg-[#1e40af] transition-colors group"
              >
                Discover Our Community
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <a
                href="https://www.1011now.com/content/news/Our-Town-Plymouth-561338721.html"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-[#1e3a5f]/12 bg-white/50 text-[#1e3a5f] font-semibold text-sm hover:border-[#2563eb]/40 hover:bg-white transition-colors group"
              >
                <PlayCircle size={18} className="text-[#2563eb]" />
                Our Town: Plymouth
                <span className="text-[#1e3a5f]/40 text-xs">10/11 News</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}