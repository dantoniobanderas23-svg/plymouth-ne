import React from "react";
import Navbar from "@/components/plymouth/Navbar";
import Footer from "@/components/plymouth/Footer";
import HeroSection from "@/components/plymouth/HeroSection";
import ExploreSection from "@/components/plymouth/ExploreSection";
import HighlightsSection from "@/components/plymouth/HighlightsSection";
import HistorySection from "@/components/plymouth/HistorySection";

export default function Home() {
  return (
    <div className="bg-[#F8FAFC] text-[#1e3a5f] min-h-screen">
      <Navbar />
      <main>
        <HeroSection />
        <ExploreSection />
        <HistorySection />
        <HighlightsSection />
      </main>
      <Footer />
    </div>
  );
}