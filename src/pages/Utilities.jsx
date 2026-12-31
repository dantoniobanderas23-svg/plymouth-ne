import React from "react";
import Navbar from "@/components/plymouth/Navbar";
import Footer from "@/components/plymouth/Footer";
import PageHeader from "@/components/plymouth/PageHeader";
import {
  Droplets, Trash2, Recycle, Zap, Flame, Wifi, CreditCard, AlertTriangle, Phone, MapPin, CheckCircle, Globe
} from "lucide-react";

const utilityFees = [
  { label: "Water Service & Usage Fee", value: "$23.00 + $2.00 per 1,000 gallons", note: "Base fee plus consumption" },
  { label: "Sewer Service Fee", value: "$30.50", note: "Monthly flat rate" },
  { label: "Sanitation Fee", value: "$26.00 per container / per yard", note: "Trash collection" },
  { label: "Past Due Fee", value: "$15.00", note: "Applied after the 20th" },
];

const paymentMethods = [
  { title: "Village Office", desc: "Pay in person during office hours" },
  { title: "Drop-Off Box", desc: "Available 24/7 at Village Hall" },
  { title: "ACH", desc: "Automatic payment — contact the Village Office to set up" },
];

const otherUtilities = [
  { icon: Zap, name: "Electricity", provider: "Norris Public Power", phone: "402-223-4038", alt: "or 800-858-4707", website: "https://norrisppd.com" },
  { icon: Flame, name: "Natural Gas", provider: "Black Hills Energy", phone: "888-890-5554", website: "https://www.blackhillsenergy.com" },
  { icon: Wifi, name: "Internet — Diode Communications", provider: "Diode Communications", phone: "402-793-5125", website: "https://www.diodecom.net" },
  { icon: Wifi, name: "Internet — Windstream", provider: "Windstream", phone: "800-605-8223", website: "https://www.gokinetic.com" },
  { icon: Wifi, name: "Internet — Zito Media", provider: "Zito Media", phone: "888-995-9486", website: "https://www.zitomedia.net" },
];

const recycleRules = [
  { type: "Recycle Container", accepts: "Cardboard, paper, plastic, aluminum", not: "No glass" },
  { type: "Mulch Pile", accepts: "Grass clippings, leaves, garden vegetation", not: "No twigs or bags" },
  { type: "Burn Pile", accepts: "Twigs, bushes, tree branches under 6\" diameter, untreated lumber", not: "No pallets, no wood with nails, no ashes, no brick or cement" },
];

export default function Utilities() {
  return (
    <div className="bg-[#F8FAFC] text-[#1e3a5f] min-h-screen">
      <Navbar />
      <main className="pt-16 lg:pt-20">
        <PageHeader
          contentKey="utilities"
          eyebrow="Utilities"
          title="Utility Services & Rates"
          subtitle="Water, sewer, sanitation, and recycling — plus contact information for other utility providers serving Plymouth."
        />

        {/* Bundled Service Info */}
        <section className="py-16">
          <div className="max-w-7xl mx-auto px-[4vw] lg:px-[8vw]">
            <div className="rounded-2xl bg-[#475569]/8 border border-[#475569]/20 p-8 flex flex-col sm:flex-row items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-[#475569] flex items-center justify-center flex-shrink-0">
                <Droplets size={22} className="text-[#F8FAFC]" />
              </div>
              <div>
                <h2 className="font-heading text-xl font-bold text-[#1e3a5f] mb-2">
                  Bundled Utility Service
                </h2>
                <p className="text-[#1e3a5f]/65 leading-relaxed">
                  The Village of Plymouth provides <strong>water, sewer, and sanitation as a
                  bundled service</strong>. Please notify the village office for an application
                  for these services.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Fee Schedule */}
        <section className="py-16 lg:py-24 relative">
          <div className="plat-grid absolute inset-0 pointer-events-none" />
          <div className="relative max-w-7xl mx-auto px-[4vw] lg:px-[8vw]">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-[#2563eb]/15 flex items-center justify-center">
                <CreditCard size={20} className="text-[#1d4ed8]" />
              </div>
              <span className="text-[#1d4ed8] font-semibold tracking-[0.2em] uppercase text-2xl lg:text-3xl">
                Fee Schedule
              </span>
            </div>
            <h2 className="font-heading text-3xl lg:text-4xl font-bold text-[#1e3a5f] tracking-tight mb-3">
              Utility Rates
            </h2>
            <p className="text-[#1e3a5f]/60 mb-10 max-w-2xl">
              Utility bills are due on the <strong className="text-[#1e3a5f]">20th of each month</strong>.
              A $15.00 past due fee is applied after the due date.
            </p>

            <div className="grid sm:grid-cols-2 gap-4">
              {utilityFees.map((fee) => (
                <div key={fee.label} className="p-6 rounded-2xl border border-[#1e3a5f]/6 bg-white/60">
                  <span className="text-xs text-[#1e3a5f]/40 uppercase tracking-wider block mb-2">
                    {fee.label}
                  </span>
                  <span className="font-heading text-xl font-bold text-[#1e3a5f] block">
                    {fee.value}
                  </span>
                  <span className="text-[#1e3a5f]/50 text-sm mt-1 block">{fee.note}</span>
                </div>
              ))}
            </div>

            <div className="mt-8">
              <h3 className="font-heading font-semibold text-[#1e3a5f] text-lg mb-4">
                Payment Methods
              </h3>
              <div className="grid sm:grid-cols-3 gap-4">
                {paymentMethods.map((method) => (
                  <div key={method.title} className="p-5 rounded-xl border border-[#1e3a5f]/6 bg-white/50">
                    <CheckCircle size={18} className="text-[#475569] mb-3" />
                    <h4 className="font-heading font-semibold text-[#1e3a5f] text-sm mb-1">
                      {method.title}
                    </h4>
                    <p className="text-[#1e3a5f]/50 text-sm">{method.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* ACH Auto-Pay CTA */}
            <div className="mt-8 p-6 rounded-2xl bg-[#2563eb]/8 border border-[#2563eb]/20 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-[#2563eb] flex items-center justify-center flex-shrink-0">
                  <CreditCard size={22} className="text-white" />
                </div>
                <div>
                  <h3 className="font-heading font-semibold text-[#1e3a5f] text-lg mb-1">
                    ACH Auto-Pay
                  </h3>
                  <p className="text-[#1e3a5f]/60 text-sm leading-relaxed">
                    Set up automatic payment for your utility bill — your payment is always on
                    time, every month. Contact the Village Clerk to enroll.
                  </p>
                </div>
              </div>
              <a
                href="mailto:plymouthclerk@diodecom.net?subject=ACH%20Auto-Pay%20Setup"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#2563eb] text-white font-semibold text-sm hover:bg-[#1e40af] transition-colors whitespace-nowrap"
              >
                Request ACH Setup
              </a>
            </div>
          </div>
        </section>

        {/* Trash Pickup */}
        <section className="py-16 lg:py-24 bg-[#F1F5F9] relative">
          <div className="plat-grid absolute inset-0 pointer-events-none" />
          <div className="relative max-w-7xl mx-auto px-[4vw] lg:px-[8vw]">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-[#475569]/10 flex items-center justify-center">
                <Trash2 size={20} className="text-[#475569]" />
              </div>
              <span className="text-[#475569] font-semibold tracking-[0.2em] uppercase text-2xl lg:text-3xl">
                Trash Collection
              </span>
            </div>
            <h2 className="font-heading text-xl lg:text-2xl font-bold text-[#1e3a5f] tracking-tight mb-4">
              Weekly Pickup
            </h2>
            <div className="grid lg:grid-cols-2 gap-8 items-center">
              <p className="text-[#1e3a5f]/65 leading-relaxed">
                <strong className="text-[#1e3a5f]">Trash pick-up is every Thursday morning</strong>
                (with some exceptions for holidays). Please have your containers out and ready
                for collection by 7:00 AM.
              </p>
              <div className="p-6 rounded-2xl bg-[#1e3a5f] text-[#F8FAFC]">
                <p className="text-[#F8FAFC]/50 text-xs uppercase tracking-wider mb-2">
                  Utility Issues?
                </p>
                <p className="text-[#F8FAFC]/70 text-sm mb-3">
                  If you have any utility (water, sewer, garbage) issues or concerns, contact
                  the Village Office:
                </p>
                <a
                  href="tel:+14026563430"
                  className="inline-flex items-center gap-2 text-[#2563eb] font-heading text-xl font-bold hover:text-[#60a5fa] transition-colors">
                  <Phone size={18} />
                  (402) 656-3430
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Recycling & Yard Waste */}
        <section className="py-16 lg:py-24 relative">
          <div className="plat-grid absolute inset-0 pointer-events-none" />
          <div className="relative max-w-7xl mx-auto px-[4vw] lg:px-[8vw]">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-[#475569]/10 flex items-center justify-center">
                <Recycle size={20} className="text-[#475569]" />
              </div>
              <span className="text-[#475569] font-semibold tracking-[0.2em] uppercase text-2xl lg:text-3xl">
                Recycling & Yard Waste
              </span>
            </div>
            <h2 className="font-heading text-xl lg:text-2xl font-bold text-[#1e3a5f] tracking-tight mb-3">
              Free to Residents
            </h2>
            <p className="text-[#1e3a5f]/60 mb-8 max-w-2xl leading-relaxed">
              Mulch, brush, and recycling are available to residents free of charge.
              The Recycling and Yard Waste Piles are located on the southeast edge of town
              on South Franklin Avenue.
            </p>

            <div className="flex items-start gap-3 mb-8 p-4 rounded-xl bg-[#2563eb]/8">
              <MapPin size={18} className="text-[#1d4ed8] mt-0.5 flex-shrink-0" />
              <p className="text-[#1e3a5f]/70 text-sm">
                <strong>Location:</strong> Southeast edge of town on South Franklin Avenue.
                Please place items in the designated areas as close to the piles as possible.
              </p>
            </div>

            <div className="grid lg:grid-cols-3 gap-4">
              {recycleRules.map((rule) => (
                <div key={rule.type} className="p-6 rounded-2xl border border-[#1e3a5f]/6 bg-white/60">
                  <h3 className="font-heading font-semibold text-[#1e3a5f] text-base mb-3">
                    {rule.type}
                  </h3>
                  <div className="flex items-start gap-2 mb-2">
                    <CheckCircle size={14} className="text-[#475569] mt-0.5 flex-shrink-0" />
                    <span className="text-[#1e3a5f]/65 text-sm">{rule.accepts}</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <AlertTriangle size={14} className="text-[#1d4ed8] mt-0.5 flex-shrink-0" />
                    <span className="text-[#1e3a5f]/55 text-sm">{rule.not}</span>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 p-5 rounded-xl bg-[#1e3a5f]/5 border border-[#1e3a5f]/8">
              <p className="text-[#1e3a5f]/60 text-sm leading-relaxed">
                <strong>Please note:</strong> Do not deposit lawn debris into the street or gutters.
                With rainfall and sump pump discharge, stagnant water in gutters is a concern.
                Per Village ordinance, it is unlawful to place snow, ice, mud, or lawn debris
                from private property onto village streets.
              </p>
            </div>
          </div>
        </section>

        {/* Other Utility Providers */}
        <section className="py-16 lg:py-24 bg-[#1e3a5f] text-[#F8FAFC]">
          <div className="max-w-7xl mx-auto px-[4vw] lg:px-[8vw]">
            <h2 className="font-heading text-3xl lg:text-4xl font-bold tracking-tight mb-3">
              Other Utility Providers
            </h2>
            <p className="text-[#F8FAFC]/60 mb-10 max-w-2xl">
              Contact information for electricity, natural gas, and internet services
              serving the Plymouth area.
            </p>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {otherUtilities.map((u) => (
                <div key={u.name} className="p-6 rounded-2xl bg-[#F8FAFC]/5 border border-[#F8FAFC]/8 hover:bg-[#F8FAFC]/8 transition-colors">
                  <u.icon size={22} className="text-[#2563eb] mb-4" />
                  <span className="text-xs text-[#F8FAFC]/40 uppercase tracking-wider block">
                    {u.name}
                  </span>
                  <h3 className="font-heading font-semibold text-[#F8FAFC] text-base mt-1 mb-3">
                    {u.provider}
                  </h3>
                  <a
                    href={`tel:+1${u.phone.replace(/\D/g, "")}`}
                    className="inline-flex items-center gap-2 text-[#2563eb] text-sm font-medium hover:text-[#60a5fa] transition-colors">
                    <Phone size={14} />
                    {u.phone}
                  </a>
                  {u.alt && (
                    <p className="text-[#F8FAFC]/40 text-xs mt-1">{u.alt}</p>
                  )}
                  {u.website && (
                    <a
                      href={u.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-[#F8FAFC]/60 text-sm hover:text-[#2563eb] transition-colors mt-3">
                      <Globe size={14} />
                      {u.website.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "")}
                    </a>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}