import React from "react";
import Navbar from "@/components/plymouth/Navbar";
import Footer from "@/components/plymouth/Footer";
import PageHeader from "@/components/plymouth/PageHeader";
import { Calendar, Clock, MapPin, Users, FileText, Gavel, Phone, TrendingUp, Globe, Download, BookOpen } from "lucide-react";
import MeetingRecords from "@/components/plymouth/MeetingRecords";

const trustees = [
  { name: "Kolbe Pfingsten", role: "Chairman" },
  { name: "Garrett Freese", role: "Vice-Chairman" },
  { name: "Bruce Wollenburg", role: "Trustee" },
  { name: "Randy Schmidt", role: "Trustee" },
  { name: "Lee Nickel", role: "Trustee" },
];

const committees = [
  { area: "East Park", members: "Bruce Wollenburg" },
  { area: "West Park", members: "Kolbe Pfingsten" },
  { area: "Pohlmann Park", members: "Eileen Pearson" },
  { area: "Streets", members: "Lee Nickel, Kolbe Pfingsten" },
  { area: "Water / Sewer & Lagoons / Garbage", members: "Randy Schmidt, Garrett Freese" },
  { area: "Safety / Health", members: "Randy Schmidt, Bruce Wollenburg, Jim Mertens" },
  { area: "Village Property / Maintenance", members: "Bruce Wollenburg, Garrett Freese, Jim Mertens" },
];

const staff = [
  { role: "Clerk / Treasurer", name: "Tana Hofstetter" },
  { role: "Maintenance", name: "James Mertens & Benjamin Fralin" },
  { role: "Water Superintendent", name: "Steven Kelley" },
  { role: "Street Superintendent", name: "Paul Valentine" },
  { role: "Building Inspector & Nuisance Enforcement Officer", name: "Chester McGrury" },
  { role: "Attorney", name: "Andrew Carothers" },
];

const planningBoard = [
  "Roger Becker",
  "Tyler Heidemann",
  "Bradley Pearson",
  "Brayden Schultis",
  "Eric Strouf",
];

const communityBoards = [
  {
    name: "Plymouth Ball Board",
    members: [
      { name: "Stacy Paxton", role: "President, Secretary & Treasurer" },
      { name: "Brad Thimm" },
      { name: "Dusty Rassmussen" },
      { name: "Rachel Schroeder" },
      { name: "Rachel Kreikemeier" },
      { name: "Lee Nickel" },
      { name: "Shana Ensz" },
    ],
  },
  {
    name: "Plymouth Library Board",
    members: [
      { name: "Lanette Schmidt", role: "President" },
      { name: "Amanda Freese", role: "Secretary" },
      { name: "Joyce Becker", role: "Treasurer" },
      { name: "Heidi Warnke" },
      { name: "Beverly Pearson" },
    ],
  },
  {
    name: "Plymouth Improvement Association Board",
    members: [
      { name: "Aaron Barela", role: "President" },
      { name: "Claire Wollenburg", role: "Vice-President" },
      { name: "Becky Henson", role: "Secretary" },
      { name: "Erica Barela", role: "Treasurer" },
      { name: "Brad Pearson" },
    ],
  },
];

const ordinances = [
  { chapter: "Chapter 1 — Civil Administration", desc: "Village administration, the Village Board, powers and duties, and public meeting procedures.", url: "https://media.base44.com/files/public/6a42d4792fba96a6b80eb92d/10929ae9f_PLY1ADMINNF.docx" },
  { chapter: "Chapter 2 — Boards & Public Facilities", desc: "Board of Health, Library Board, and other public facility boards and their duties.", url: "https://media.base44.com/files/public/6a42d4792fba96a6b80eb92d/851b64eec_PLY2BDSPUBFACNF.docx" },
  { chapter: "Chapter 3 — Misdemeanors", desc: "General misdemeanors, disorderly conduct, nuisance, and public safety offenses.", url: "https://media.base44.com/files/public/6a42d4792fba96a6b80eb92d/43aafabef_PLY3MISDEMEANORSNF.docx" },
  { chapter: "Chapter 4 — Vehicles & Traffic", desc: "Traffic regulations, speed limits, parking, and vehicle ordinances.", url: "https://media.base44.com/files/public/6a42d4792fba96a6b80eb92d/40d6d36f4_PLY4VEHTRAFFNF.docx" },
  { chapter: "Chapter 5 — Business Regulations", desc: "Alcoholic beverages, licensing, and regulations for businesses operating in the village.", url: "https://media.base44.com/files/public/6a42d4792fba96a6b80eb92d/c3e17aabf_PLY5BUSINESSNF.docx" },
  { chapter: "Chapter 6 — Public Ways & Property", desc: "Municipal property, streets, obstructions, and public right-of-way regulations.", url: "https://media.base44.com/files/public/6a42d4792fba96a6b80eb92d/260e31897_PLY6PUBWAYSNF.docx" },
  { chapter: "Chapter 7 — Public Utilities", desc: "Water, sewer, billing, and village-operated public utility ordinances.", url: "https://media.base44.com/files/public/6a42d4792fba96a6b80eb92d/4350300e0_PLY7PUBUTILNF.docx" },
  { chapter: "Chapter 8 — Fire Regulations", desc: "Fire department, fire prevention, hazardous materials, and fireworks regulations.", url: "https://media.base44.com/files/public/6a42d4792fba96a6b80eb92d/cc9d7ed0b_PLY8FIREREGSNF.docx" },
  { chapter: "Chapter 9 — Building Regulations", desc: "Permit requirements, inspection procedures, and adopted building codes.", url: "https://media.base44.com/files/public/6a42d4792fba96a6b80eb92d/5239b6d9c_PLY9BLDGREGSNF.docx" },
  { chapter: "Chapter 10 — General Index", desc: "Full alphabetical index of the Plymouth Village Code.", url: "https://media.base44.com/files/public/6a42d4792fba96a6b80eb92d/bec2664ac_PLYINDEX.xlsx" },
];

export default function Government() {
  return (
    <div className="bg-[#F8FAFC] text-[#1e3a5f] min-h-screen">
      <Navbar />
      <main className="pt-16 lg:pt-20">
        <PageHeader
          contentKey="government"
          eyebrow="Government"
          title="Village Governance"
          subtitle="Your elected officials, village staff, and community boards — governing Plymouth with transparency and accountability."
          dark
        />

        {/* Meeting Info Banner */}
        <section className="py-16 relative">
          <div className="max-w-7xl mx-auto px-[4vw] lg:px-[8vw]">
            <div className="rounded-2xl bg-[#1e3a5f] text-[#F8FAFC] p-8 lg:p-10">
              <div className="grid lg:grid-cols-2 gap-8 items-center">
                <div>
                  <div className="flex items-center gap-3 mb-4">
                    <Calendar size={20} className="text-[#2563eb]" />
                    <span className="text-[#2563eb] font-semibold tracking-[0.2em] uppercase text-2xl lg:text-3xl">
                      Village Board Meetings
                    </span>
                  </div>
                  <h2 className="font-heading text-2xl lg:text-3xl font-bold mb-4">
                    Second Monday of Every Month
                  </h2>
                  <p className="text-[#F8FAFC]/65 leading-relaxed">
                    The Village Board meets at <strong className="text-[#F8FAFC]">7:30 PM</strong> in the
                    Village Banquet Room at <strong className="text-[#F8FAFC]">313 East Main St</strong>.
                    The Public Meetings Act is followed, and a copy of the Open Meeting Act is posted
                    on the north wall of the meeting room for public inspection.
                  </p>
                </div>
                <div className="space-y-4">
                  <div className="flex items-start gap-3 p-4 rounded-xl bg-[#F8FAFC]/8">
                    <Clock size={18} className="text-[#2563eb] mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="font-medium text-sm">7:30 PM — Second Monday monthly</p>
                      <p className="text-[#F8FAFC]/50 text-xs mt-1">Village Banquet Room</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 p-4 rounded-xl bg-[#F8FAFC]/8">
                    <MapPin size={18} className="text-[#2563eb] mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="font-medium text-sm">313 East Main St</p>
                      <p className="text-[#F8FAFC]/50 text-xs mt-1">Plymouth, NE 68424</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 p-4 rounded-xl bg-[#2563eb]/12">
                    <FileText size={18} className="text-[#2563eb] mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="font-medium text-sm">Contact the Village Clerk</p>
                      <p className="text-[#F8FAFC]/50 text-xs mt-1">At least 24 hours prior to be placed on the agenda</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="mt-8 pt-8 border-t border-[#F8FAFC]/10">
                <p className="text-[#F8FAFC]/55 text-sm italic">
                  Want to get involved? Join us by serving on the Board or other various committees.
                  Contact Village Hall to learn more.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Agendas & Minutes */}
        <section className="py-16 lg:py-20 bg-[#F1F5F9] relative">
          <div className="plat-grid absolute inset-0 pointer-events-none" />
          <div className="relative max-w-7xl mx-auto px-[4vw] lg:px-[8vw]">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-[#2563eb]/15 flex items-center justify-center">
                <FileText size={20} className="text-[#1d4ed8]" />
              </div>
              <span className="text-[#1d4ed8] font-semibold tracking-[0.2em] uppercase text-2xl lg:text-3xl">
                Agendas & Minutes
              </span>
            </div>
            <h2 className="font-heading text-3xl lg:text-4xl font-bold text-[#1e3a5f] tracking-tight mb-3">
              Board Meeting Records
            </h2>
            <p className="text-[#1e3a5f]/60 mb-10 max-w-2xl leading-relaxed">
              Browse agendas and minutes by year. Click a year to expand and download meeting documents by date.
            </p>
            <MeetingRecords />
          </div>
        </section>

        {/* Board of Trustees */}
        <section className="py-20 lg:py-28 relative">
          <div className="plat-grid absolute inset-0 pointer-events-none" />
          <div className="relative max-w-7xl mx-auto px-[4vw] lg:px-[8vw]">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-[#2563eb]/15 flex items-center justify-center">
                <Users size={20} className="text-[#1d4ed8]" />
              </div>
              <span className="text-[#1d4ed8] font-semibold tracking-[0.2em] uppercase text-2xl lg:text-3xl">
                Elected Officials
              </span>
            </div>
            <h2 className="font-heading text-3xl lg:text-4xl font-bold text-[#1e3a5f] tracking-tight mb-3">
              Village Board of Trustees
            </h2>
            <p className="text-[#1e3a5f]/60 mb-10 max-w-2xl">
              The Village of Plymouth is governed by five elected officials, elected at large
              for four-year terms.
            </p>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {trustees.map((t) => (
                <div key={t.name} className="p-6 rounded-2xl border border-[#1e3a5f]/6 bg-white/60 hover:shadow-md transition-all">
                  <div className="w-12 h-12 rounded-full bg-[#1e3a5f] flex items-center justify-center mb-3">
                    <span className="font-heading font-bold text-[#F8FAFC] text-lg">
                      {t.name.charAt(0)}
                    </span>
                  </div>
                  <h3 className="font-heading font-semibold text-[#1e3a5f] text-base">{t.name}</h3>
                  <span className="text-[#2563eb] text-xs font-semibold tracking-wide uppercase mt-1 block">
                    {t.role}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Ordinances */}
        <section className="py-20 lg:py-28 relative">
          <div className="plat-grid absolute inset-0 pointer-events-none" />
          <div className="relative max-w-7xl mx-auto px-[4vw] lg:px-[8vw]">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-[#475569]/10 flex items-center justify-center">
                <BookOpen size={20} className="text-[#475569]" />
              </div>
              <span className="text-[#475569] font-semibold tracking-[0.2em] uppercase text-2xl lg:text-3xl">
                Ordinances
              </span>
            </div>
            <h2 className="font-heading text-3xl lg:text-4xl font-bold text-[#1e3a5f] tracking-tight mb-3">
              Village Ordinances & Codes
            </h2>
            <p className="text-[#1e3a5f]/60 mb-10 max-w-2xl leading-relaxed">
              Access the municipal codes, zoning regulations, and local ordinances that govern the Village of Plymouth.
            </p>
            <div className="grid sm:grid-cols-2 gap-4">
              {ordinances.map((ord) => (
                <div key={ord.chapter} className="flex items-center justify-between p-5 rounded-xl border border-[#1e3a5f]/6 bg-white/60 hover:bg-white hover:shadow-md transition-all">
                  <div className="flex-1 min-w-0 mr-4">
                    <h3 className="font-heading font-semibold text-[#1e3a5f] text-sm mb-1">{ord.chapter}</h3>
                    <p className="text-[#1e3a5f]/50 text-xs leading-relaxed">{ord.desc}</p>
                  </div>
                  {ord.url ? (
                    <a href={ord.url} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 text-[#2563eb] hover:text-[#1e40af] transition-colors flex-shrink-0">
                      <Download size={16} />
                      <span className="text-xs font-semibold">PDF</span>
                    </a>
                  ) : (
                    <span className="text-[10px] text-[#1e3a5f]/30 font-medium whitespace-nowrap flex-shrink-0">Coming Soon</span>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Committees */}
        <section className="py-20 lg:py-28 bg-[#F1F5F9] relative">
          <div className="plat-grid absolute inset-0 pointer-events-none" />
          <div className="relative max-w-7xl mx-auto px-[4vw] lg:px-[8vw]">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-[#475569]/10 flex items-center justify-center">
                <Gavel size={20} className="text-[#475569]" />
              </div>
              <span className="text-[#475569] font-semibold tracking-[0.2em] uppercase text-2xl lg:text-3xl">
                Committees
              </span>
            </div>
            <h2 className="font-heading text-3xl lg:text-4xl font-bold text-[#1e3a5f] tracking-tight mb-10">
              Board Reorganization Committees
            </h2>
            <div className="grid sm:grid-cols-2 gap-4">
              {committees.map((c) => (
                <div key={c.area} className="flex items-center justify-between p-5 rounded-xl border border-[#1e3a5f]/6 bg-white/60">
                  <span className="font-heading font-semibold text-[#1e3a5f] text-sm">{c.area}</span>
                  <span className="text-[#1e3a5f]/55 text-sm text-right">{c.members}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Village Staff */}
        <section className="py-20 lg:py-28 relative">
          <div className="plat-grid absolute inset-0 pointer-events-none" />
          <div className="relative max-w-7xl mx-auto px-[4vw] lg:px-[8vw]">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-[#2563eb]/15 flex items-center justify-center">
                <Users size={20} className="text-[#1d4ed8]" />
              </div>
              <span className="text-[#1d4ed8] font-semibold tracking-[0.2em] uppercase text-2xl lg:text-3xl">
                Village Staff
              </span>
            </div>
            <h2 className="font-heading text-3xl lg:text-4xl font-bold text-[#1e3a5f] tracking-tight mb-10">
              Who Serves Plymouth
            </h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {staff.map((s) => (
                <div key={s.role} className="p-5 rounded-2xl border border-[#1e3a5f]/6 bg-white/50">
                  <span className="text-xs text-[#1e3a5f]/40 uppercase tracking-wider block">
                    {s.role}
                  </span>
                  <span className="font-heading font-semibold text-[#1e3a5f] text-base mt-1 block">
                    {s.name}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Economic Development */}
        <section className="py-20 lg:py-28 bg-[#F1F5F9] relative">
          <div className="plat-grid absolute inset-0 pointer-events-none" />
          <div className="relative max-w-7xl mx-auto px-[4vw] lg:px-[8vw]">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-[#475569]/10 flex items-center justify-center">
                <TrendingUp size={20} className="text-[#475569]" />
              </div>
              <span className="text-[#475569] font-semibold tracking-[0.2em] uppercase text-2xl lg:text-3xl">
                Economic Development
              </span>
            </div>
            <h2 className="font-heading text-3xl lg:text-4xl font-bold text-[#1e3a5f] tracking-tight mb-3">
              Grow With Plymouth
            </h2>
            <p className="text-[#1e3a5f]/60 mb-10 max-w-2xl leading-relaxed">
              Resources for businesses and residents looking to invest, expand, or set up
              services in the Village of Plymouth and Jefferson County.
            </p>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
              <a href="https://opportunity.nebraska.gov/" target="_blank" rel="noopener noreferrer" className="group p-6 rounded-2xl border border-[#1e3a5f]/6 bg-white/60 hover:bg-white hover:shadow-md transition-all">
                <Globe size={20} className="text-[#475569] mb-3" />
                <h3 className="font-heading font-semibold text-[#1e3a5f] text-base mb-1">Nebraska Opportunity</h3>
                <p className="text-[#1e3a5f]/50 text-sm mb-3">Statewide economic development resources and incentives.</p>
                <span className="text-[#2563eb] text-sm font-semibold group-hover:underline">opportunity.nebraska.gov</span>
              </a>
              <a href="https://app.locationone.com/areas/counties/59ed7fdc994c2e62b62c3853?organization=59eaba35bec80e09b4bbf84a" target="_blank" rel="noopener noreferrer" className="group p-6 rounded-2xl border border-[#1e3a5f]/6 bg-white/60 hover:bg-white hover:shadow-md transition-all">
                <MapPin size={20} className="text-[#475569] mb-3" />
                <h3 className="font-heading font-semibold text-[#1e3a5f] text-base mb-1">Jefferson County</h3>
                <p className="text-[#1e3a5f]/50 text-sm mb-3">County-level sites and buildings data on Location One.</p>
                <span className="text-[#2563eb] text-sm font-semibold group-hover:underline">Jefferson County Profile</span>
              </a>
              <a href="https://app.locationone.com/areas/communities/59ed7fc5994c2e62b62c0bf8?organization=59eaba35bec80e09b4bbf84a" target="_blank" rel="noopener noreferrer" className="group p-6 rounded-2xl border border-[#1e3a5f]/6 bg-white/60 hover:bg-white hover:shadow-md transition-all">
                <MapPin size={20} className="text-[#475569] mb-3" />
                <h3 className="font-heading font-semibold text-[#1e3a5f] text-base mb-1">Plymouth Community</h3>
                <p className="text-[#1e3a5f]/50 text-sm mb-3">Community profile and available properties in Plymouth.</p>
                <span className="text-[#2563eb] text-sm font-semibold group-hover:underline">Plymouth Profile</span>
              </a>
            </div>

          </div>
        </section>

        {/* Planning & Zoning + Community Boards */}
        <section className="py-20 lg:py-28 bg-[#1e3a5f] text-[#F8FAFC]">
          <div className="max-w-7xl mx-auto px-[4vw] lg:px-[8vw]">
            <div className="mb-12">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-[#2563eb]/15 flex items-center justify-center">
                  <FileText size={20} className="text-[#2563eb]" />
                </div>
                <span className="text-[#2563eb] font-semibold tracking-[0.2em] uppercase text-2xl lg:text-3xl">
                  Planning & Zoning
                </span>
              </div>
              <h2 className="font-heading text-3xl lg:text-4xl font-bold tracking-tight mb-3">
                Planning & Zoning Board
              </h2>
              <p className="text-[#F8FAFC]/60 max-w-2xl mb-6 leading-relaxed">
                The purpose of the Planning and Zoning Board is to make recommendations to the
                Village Board regarding proposed amendments to the comprehensive plan and zoning
                regulations within the jurisdiction of the Village.
              </p>
              <div className="flex flex-wrap gap-3">
                {planningBoard.map((name) => (
                  <span key={name} className="px-4 py-2 rounded-full bg-[#F8FAFC]/8 border border-[#F8FAFC]/10 text-sm">
                    {name}
                  </span>
                ))}
              </div>
            </div>

            <div className="pt-12 border-t border-[#F8FAFC]/10">
              <h2 className="font-heading text-3xl lg:text-4xl font-bold tracking-tight mb-10">
                Additional Community Boards
              </h2>
              <div className="grid lg:grid-cols-3 gap-6">
                {communityBoards.map((board) => (
                  <div key={board.name} className="p-6 rounded-2xl bg-[#F8FAFC]/5 border border-[#F8FAFC]/8">
                    <h3 className="font-heading font-semibold text-base mb-4 text-[#2563eb]">
                      {board.name}
                    </h3>
                    <ul className="space-y-2.5">
                      {board.members.map((m) => (
                        <li key={m.name} className="flex items-center justify-between">
                          <span className="text-sm text-[#F8FAFC]/75">{m.name}</span>
                          {m.role && (
                            <span className="text-[10px] text-[#F8FAFC]/40 uppercase tracking-wider">
                              {m.role}
                            </span>
                          )}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-12 p-6 rounded-2xl bg-[#2563eb]/8 border border-[#2563eb]/20 flex flex-col sm:flex-row items-center justify-between gap-4">
              <p className="text-[#F8FAFC]/70 text-sm">
                Interested in serving your community? The Village welcomes new voices.
              </p>
              <a
                href="tel:+14026563430"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#2563eb] text-[#1e3a5f] font-semibold text-sm hover:bg-[#1e40af] transition-colors whitespace-nowrap"
              >
                <Phone size={14} />
                (402) 656-3430
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}