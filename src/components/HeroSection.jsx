import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Receipt, BookOpen, AlertCircle } from "lucide-react";
import { Link } from "react-router-dom";
import { useSiteContent, lines } from "@/hooks/useSiteContent";

const slides = [
  { src: "https://media.base44.com/images/public/6a42d4792fba96a6b80eb92d/c44a240cc_Welcomesign.jpg", alt: "Plymouth Welcomes You sign" },
  { src: "https://media.base44.com/images/public/6a42d4792fba96a6b80eb92d/f644fa141_Splashpad.jpg", alt: "Plymouth splash pad and playground" },
  { src: "https://media.base44.com/images/public/6a42d4792fba96a6b80eb92d/e83957648_EastPark.jpg", alt: "East Park playground in Plymouth" },
  { src: "https://media.base44.com/images/public/6a42d4792fba96a6b80eb92d/7614c3f3e_WestPark.jpg", alt: "West Park playground in Plymouth" },
  { src: "https://media.base44.com/images/public/6a42d4792fba96a6b80eb92d/9d5fac2ab_PohlmannPark.jpg", alt: "Pohlmann Park welcome sign in Plymouth" },
];

const DEFAULT_BULLETIN = [
  "Monthly Village Board meetings — see the Events & Government pages for the current schedule",
  "Trash pickup every Thursday morning — have bins out by 7:00 AM",
  "Recycling & yard waste site open on South Franklin Avenue — free to residents",
  "Utility bills due the 20th of each month — pay at Village Office, drop box, or ACH",
];

const quickActions = [
  { icon: Receipt, label: "Utilities", desc: "Water, sewer & sanitation billing", path: "/utilities", color: "bg-[#2563eb]" },
  { icon: BookOpen, label: "Village Board", desc: "Meet your elected officials", path: "/government", color: "bg-[#475569]" },
  { icon: AlertCircle, label: "Report a Concern", desc: "Contact Village Hall", path: "/contact", color: "bg-[#1e3a5f]" },
];

export default function HeroSection() {
  const [current, setCurrent] = useState(0);
  const { get } = useSiteContent();

  const hero = get("home_hero");
  const heroLines = (hero?.title || "Welcome to\nPlymouth")
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);
  const heroSubtitle =
    hero?.subtitle ||
    "A close-knit Nebraska community rooted in the prairie — where neighbors know each other by name and small-town values still guide the way.";
  const bulletinItems = lines(get("home_bulletin")?.body, DEFAULT_BULLETIN);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="home" className="relative min-h-screen">
      <div className="absolute inset-0 overflow-hidden">
        <AnimatePresence mode="sync">
          <motion.img
            key={current}
            src={slides[current].src}
            alt={slides[current].alt}
            className="w-full h-full object-cover absolute inset-0"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.5, ease: "easeInOut" }}
          />
        </AnimatePresence>
        <div className="absolute inset-0 bg-gradient-to-t from-[#1e3a5f]/90 via-[#1e3a5f]/50 to-[#1e3a5f]/30 pointer-events-none" />
      </div>

      <div className="relative pt-16 lg:pt-20">
        <div className="max-w-7xl mx-auto px-[4vw] lg:px-[8vw] min-h-[calc(100vh-5rem)] flex flex-col justify-center py-20">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="max-w-2xl"
          >
            <span className="inline-flex items-center gap-2 text-[#60a5fa] text-xs font-semibold tracking-[0.25em] uppercase mb-6 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full">
              <span className="w-1.5 h-1.5 rounded-full bg-[#2563eb]" />
              Village of Plymouth · Jefferson County
            </span>
            <h1 className="font-heading text-5xl sm:text-6xl lg:text-7xl font-bold text-[#F8FAFC] leading-[1.05] tracking-tight mb-6">
              {heroLines[0]}
              {heroLines.length > 1 && (
                <>
                  <br />
                  <span className="text-[#60a5fa]">{heroLines.slice(1).join(" ")}</span>
                </>
              )}
            </h1>
            <p className="text-[#F8FAFC]/85 text-lg lg:text-xl max-w-xl mb-10 leading-relaxed">
              {heroSubtitle}
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="grid sm:grid-cols-3 gap-4 max-w-3xl"
          >
            {quickActions.map((action) => (
              <Link
                key={action.label}
                to={action.path}
                className="group flex items-center gap-4 p-4 rounded-2xl bg-white/10 backdrop-blur-md border border-white/15 hover:bg-white/15 hover:border-[#2563eb]/40 transition-all duration-300"
              >
                <div className={`${action.color} w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0`}>
                  <action.icon size={20} className="text-white" />
                </div>
                <div className="flex-1 min-w-0">
                  <span className="font-heading font-semibold text-[#F8FAFC] text-sm block">
                    {action.label}
                  </span>
                  <span className="text-[#F8FAFC]/55 text-xs">{action.desc}</span>
                </div>
                <ArrowRight
                  size={16}
                  className="text-[#F8FAFC]/30 group-hover:text-[#60a5fa] group-hover:translate-x-1 transition-all duration-300 flex-shrink-0"
                />
              </Link>
            ))}
          </motion.div>
        </div>
      </div>

      <div className="relative flex items-center justify-center gap-2 pb-4">
        {slides.map((_, i) => (
          <button
            key={i}
            type="button"
            onClick={() => setCurrent(i)}
            className={`h-2 rounded-full transition-all duration-300 ${
              i === current ? "w-8 bg-[#60a5fa]" : "w-2 bg-white/30 hover:bg-white/50"
            }`}
            aria-label={`Slide ${i + 1}`}
          />
        ))}
      </div>

      <div className="relative bg-[#1e3a5f] text-[#F8FAFC] py-3 overflow-hidden border-t border-white/10">
        <div className="flex animate-ticker whitespace-nowrap">
          {bulletinItems.map((item, i) => (
            <span key={`primary-${i}`} className="inline-flex items-center mx-8 text-sm">
              <span className="w-1.5 h-1.5 rounded-full bg-[#2563eb] mr-3 flex-shrink-0" />
              {item}
            </span>
          ))}
          {bulletinItems.map((item, i) => (
            <span key={`dup-${i}`} aria-hidden="true" className="inline-flex items-center mx-8 text-sm">
              <span className="w-1.5 h-1.5 rounded-full bg-[#2563eb] mr-3 flex-shrink-0" />
              {item}
            </span>
          ))}
        </div>
      </div>

      <style>{`
        @keyframes ticker {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-ticker {
          animation: ticker 45s linear infinite;
        }
      `}</style>
    </section>
  );
}
