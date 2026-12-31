import React from "react";
import Navbar from "@/components/plymouth/Navbar";
import Footer from "@/components/plymouth/Footer";
import PageHeader from "@/components/plymouth/PageHeader";
import { FileText, Download } from "lucide-react";

const forms = [
  {
    title: "Utility Service Application & Agreement",
    description: "Start new water, sewer, and garbage utility service at a Plymouth address.",
    url: "https://media.base44.com/files/public/6a42d4792fba96a6b80eb92d/24a22b352_Forms-UtilityServiceApplication-Agreement.pdf",
  },
  {
    title: "Automatic Payment Authorization (ACH)",
    description: "Set up automatic monthly deduction from your bank account for utility bills.",
    url: "https://media.base44.com/files/public/6a42d4792fba96a6b80eb92d/90a1bb0c1_Forms-AutomaticPaymentAuthorizationForm.pdf",
  },
  {
    title: "Dog License Application",
    description: "Annual dog license required for all dogs over 6 months within village limits. Due by May 1st.",
    url: "https://media.base44.com/files/public/6a42d4792fba96a6b80eb92d/3f3fc65e0_Forms-DogLicienceApplication.pdf",
  },
  {
    title: "Building Permit Application",
    description: "Required for any structural change, new construction, fence, deck, demolition, or moving of structures.",
    url: "https://media.base44.com/files/public/6a42d4792fba96a6b80eb92d/c3b57abb0_Forms-BuildingPermitApplication.pdf",
  },
  {
    title: "Community Center Rental Agreement",
    description: "Rent the Village Banquet Room, Auditorium, or entire Community Building for events.",
    url: "https://media.base44.com/files/public/6a42d4792fba96a6b80eb92d/a3bb1c198_Forms-CommunityCenterRentalPolicyCleaningDuties.pdf",
  },
];

export default function Forms() {
  return (
    <div className="bg-[#F8FAFC] text-[#1e3a5f] min-h-screen">
      <Navbar />
      <main className="pt-16 lg:pt-20">
        <PageHeader
          contentKey="forms"
          eyebrow="Forms & Documents"
          title="Village Forms"
          subtitle="Download and print official Village of Plymouth forms. Contact Village Hall with any questions at (402) 656-3430."
          dark
        />

        <section className="py-20 lg:py-28 relative">
          <div className="plat-grid absolute inset-0 pointer-events-none" />
          <div className="relative max-w-4xl mx-auto px-[4vw] lg:px-[8vw]">
            <div className="space-y-4">
              {forms.map((form) => (
                <div
                  key={form.title}
                  className="flex items-center justify-between gap-6 p-6 rounded-2xl border border-[#1e3a5f]/6 bg-white/60 hover:bg-white hover:shadow-md transition-all group"
                >
                  <div className="flex items-start gap-4">
                    <div className="w-11 h-11 rounded-xl bg-[#2563eb]/10 flex items-center justify-center flex-shrink-0">
                      <FileText size={20} className="text-[#2563eb]" />
                    </div>
                    <div>
                      <h3 className="font-heading font-semibold text-[#1e3a5f] text-base mb-1">
                        {form.title}
                      </h3>
                      <p className="text-[#1e3a5f]/55 text-sm leading-relaxed">
                        {form.description}
                      </p>
                    </div>
                  </div>
                  <a
                    href={form.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#1e3a5f] text-white font-semibold text-sm hover:bg-[#2563eb] transition-colors whitespace-nowrap flex-shrink-0"
                  >
                    <Download size={14} />
                    Download
                  </a>
                </div>
              ))}
            </div>

            <div className="mt-12 p-6 rounded-2xl bg-[#1e3a5f]/5 border border-[#1e3a5f]/10">
              <p className="text-[#1e3a5f]/65 text-sm leading-relaxed">
                <strong className="text-[#1e3a5f]">Need help?</strong> Contact Village Hall at{" "}
                <a href="tel:+14026563430" className="text-[#2563eb] font-semibold hover:underline">(402) 656-3430</a>{" "}
                or{" "}
                <a href="mailto:plymouthclerk@diodecom.net" className="text-[#2563eb] font-semibold hover:underline">plymouthclerk@diodecom.net</a>.
                Office hours: Mon–Thu, 7:30 AM – 6:00 PM.
              </p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}