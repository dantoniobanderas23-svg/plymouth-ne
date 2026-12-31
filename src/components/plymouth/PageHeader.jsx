import React from "react";
import { motion } from "framer-motion";
import { useSiteContent } from "@/hooks/useSiteContent";

export default function PageHeader({ eyebrow, title, subtitle, dark, contentKey }) {
  const { get } = useSiteContent();
  const override = contentKey ? get(contentKey) : null;

  const finalEyebrow = override?.eyebrow || eyebrow;
  const finalTitle = override?.title || title;
  const finalSubtitle = override?.subtitle || subtitle;

  return (
    <section className={`relative overflow-hidden ${dark ? "bg-[#1e3a5f] text-[#F8FAFC]" : "bg-[#F1F5F9]"}`}>
      <div className="plat-grid absolute inset-0 pointer-events-none" />
      <div className="relative max-w-7xl mx-auto px-[4vw] lg:px-[8vw] py-20 lg:py-28">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <span className={`text-xs font-semibold tracking-[0.2em] uppercase block mb-4 ${
            dark ? "text-[#2563eb]" : "text-[#475569]"
          }`}>
            {finalEyebrow}
          </span>
          <h1 className={`font-heading text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight mb-5 leading-[1.1] whitespace-pre-line ${
            dark ? "text-[#F8FAFC]" : "text-[#1e3a5f]"
          }`}>
            {finalTitle}
          </h1>
          <p className={`text-base lg:text-lg max-w-2xl leading-relaxed ${
            dark ? "text-[#F8FAFC]/60" : "text-[#1e3a5f]/60"
          }`}>
            {finalSubtitle}
          </p>
        </motion.div>
      </div>
    </section>
  );
}