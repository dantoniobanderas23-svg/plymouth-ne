import React, { useState } from "react";
import { motion } from "framer-motion";
import Navbar from "@/components/plymouth/Navbar";
import Footer from "@/components/plymouth/Footer";
import PageHeader from "@/components/plymouth/PageHeader";
import { Search, MapPin, Store, Phone, Globe } from "lucide-react";

const categories = [
  "All",
  "Agriculture & Farming",
  "Automotive",
  "Beauty & Salon",
  "Construction & Trades",
  "Financial Services",
  "Food & Dining",
  "Health & Wellness",
  "Retail & Shops",
  "Services",
  "Arts & Recreation",
];

const businesses = [
  { name: "Auto Repair Plus", category: "Automotive", desc: "Full-service auto repair shop — cars and trucks.", address: "306 E Main St", phone: "(402) 656-4245", website: "https://autorepairplus.net" },
  { name: "Bart's Bar & Grill", category: "Food & Dining", desc: "Local bar and grill serving food and drinks.", address: "109 E Main St", phone: "(402) 656-3023", website: "https://www.facebook.com/bartsbarandgrill" },
  { name: "Becker Construction", category: "Construction & Trades", desc: "General contractor and construction services.", address: "404 E Rose St", phone: "(402) 656-5085" },
  { name: "BK Emerald Salon", category: "Beauty & Salon", desc: "Hair and beauty salon.", address: "322 E Main St", phone: "(402) 300-0551" },
  { name: "Blissfully Blessed Baked Goods", category: "Food & Dining", desc: "Custom-order baked goods and treats.", address: "208 E Rose St", phone: "(402) 806-2469", website: "https://www.facebook.com/61586851134867" },
  { name: "Brandt & Schmidt LLC", category: "Agriculture & Farming", desc: "Agricultural services and farming.", phone: "(402) 520-3709" },
  { name: "Chuckwagon Quilts and Gifts", category: "Retail & Shops", desc: "Quilting supplies and handmade gifts.", phone: "(480) 290-5829" },
  { name: "Country Curl Beauty", category: "Beauty & Salon", desc: "Beauty salon and hair services.", address: "57635 724th Rd", phone: "(402) 656-3193" },
  { name: "D & K Agri Sales", category: "Agriculture & Farming", desc: "Agricultural sales and trucking services.", address: "409 S Madison Ave", phone: "(402) 656-4445", website: "https://www.dandkagrisales.com" },
  { name: "Day Lily Drive", category: "Retail & Shops", desc: "Daylily nursery and garden specialty.", address: "57762 721st Rd", phone: "(402) 239-9524", website: "https://www.daylilydrive.com" },
  { name: "Dynamic Contracting LLC", category: "Construction & Trades", desc: "General contracting and construction services.", address: "72227 578th Ave", phone: "(402) 587-0971" },
  { name: "Epp Ag Painting", category: "Construction & Trades", desc: "Farm tractor and implement painting & restoration.", address: "57620 721st Rd", phone: "(402) 520-2139", website: "https://www.facebook.com/EppsEquipmentLLC" },
  { name: "Farmers Cooperative", category: "Agriculture & Farming", desc: "Full-service agricultural cooperative.", address: "200 N East St", phone: "(402) 656-3215", website: "https://www.farmersco-operative.com" },
  { name: "Farmers Co-op — County Store", category: "Retail & Shops", desc: "Farm supply store with feed, seed, and more.", address: "503 E Maple St", phone: "(402) 656-4000", website: "https://www.farmersco-operative.com/locations" },
  { name: "Farmers Co-op — Elevator", category: "Agriculture & Farming", desc: "Grain elevator and storage.", address: "105 N Madison Ave", phone: "(402) 656-3795", website: "https://www.farmersco-operative.com/locations" },
  { name: "Farmers Co-op — Tire Store", category: "Automotive", desc: "Tire sales and service.", address: "503 E Maple St", phone: "(402) 656-4000", website: "https://www.farmersco-operative.com/locations" },
  { name: "Farmers Co-op — Service Station", category: "Automotive", desc: "Fuel and convenience.", address: "503 E Maple St", phone: "(402) 656-4000", website: "https://www.farmersco-operative.com/locations" },
  { name: "Farmers Co-op — Agronomy", category: "Agriculture & Farming", desc: "Crop protection, fertilizer, and agronomy services.", address: "501 E Main St", phone: "(402) 656-3615", website: "https://www.farmersco-operative.com" },
  { name: "First Tri-County Bank", category: "Financial Services", desc: "Community bank serving Plymouth and the Tri-County area.", address: "202 N Cherry St", phone: "(402) 656-3225", website: "https://ftcb1.com" },
  { name: "Harman-Wright Mortuary", category: "Services", desc: "Funeral and cremation services.", phone: "(402) 223-4043", website: "https://harmanwrightmortuary.com" },
  { name: "Hollis Home & Co.", category: "Retail & Shops", desc: "Small business and local market.", address: "316 N Madison Ave #300", phone: "(402) 405-1941" },
  { name: "Hueske's Inc", category: "Construction & Trades", desc: "Center pivot irrigation sales and service.", address: "116 W Broad Ave, DeWitt, NE", phone: "(402) 683-4815", website: "http://hueskesinc.com" },
  { name: "Jantzen Harvesting", category: "Agriculture & Farming", desc: "Custom harvesting and trucking.", address: "57540 724th Rd", phone: "(402) 239-1229", website: "https://www.facebook.com/jantzenharvestingllc" },
  { name: "L & J Horsemanship", category: "Arts & Recreation", desc: "Horsemanship training and lessons.", address: "72170 577th Ave", phone: "(402) 239-5978" },
  { name: "Leisure Lake Boer Goats", category: "Agriculture & Farming", desc: "Boer goat breeding and sales.", address: "57640 724th Rd", phone: "(402) 656-4275", website: "https://www.facebook.com/leisurelakeboergoats" },
  { name: "Little Tuggers Youth Tractor Pull", category: "Arts & Recreation", desc: "Family fun pedal tractor pulls for kids.", address: "57465 Hwy 4", phone: "(402) 520-1925", website: "https://www.facebook.com/Little-Tuggers" },
  { name: "Live Love Dance", category: "Arts & Recreation", desc: "Dance studio offering classes for all ages.", address: "103 E Main St", phone: "(402) 520-3324", website: "https://www.facebook.com/livelovedanceCo" },
  { name: "Mammoth Electric", category: "Construction & Trades", desc: "Licensed electrician serving Plymouth and surrounding area.", address: "207 N Jefferson Ave", phone: "(402) 239-0115", website: "https://mammothelectricne.com" },
  { name: "Milius Hardware", category: "Retail & Shops", desc: "Hardware store with lumber, tools, and supplies.", address: "108 E Main St", phone: "(402) 656-4555", website: "http://www.milushardwareplymouth.com" },
  { name: "P-Town Daily Grind", category: "Food & Dining", desc: "Hometown coffee shop with custom apparel.", address: "102 E Main St", phone: "(402) 520-2215", website: "https://www.facebook.com/P-Towns-Daily-Grind" },
  { name: "Plymouth Ag Group", category: "Agriculture & Farming", desc: "Sow herd production and pork operations.", address: "2700 S 13th St, Beatrice, NE", phone: "(402) 228-3488", website: "https://pagpork.farm" },
  { name: "Plymouth Custom Woodworking", category: "Construction & Trades", desc: "Custom cabinets and woodworking.", address: "71980 578th Ave", phone: "(402) 520-0097", website: "https://www.facebook.com/Plymouth-Custom-Woodworking" },
  { name: "Plymouth Electric Inc.", category: "Construction & Trades", desc: "Electrical contractor for residential and commercial.", address: "103 E Main St", phone: "(402) 656-4505", website: "https://www.plymouthelectric.com" },
  { name: "Plymouth Irrigation", category: "Agriculture & Farming", desc: "Irrigation systems and services.", address: "105 E Main St", phone: "(402) 656-5455", website: "https://www.plymouthirrigation.com" },
  { name: "Plymouth Self Storage", category: "Services", desc: "Self-storage units for rent.", address: "110 S Ash Ave", phone: "(402) 656-5115" },
  { name: "Plymouth Veterinary Clinic", category: "Health & Wellness", desc: "Veterinary care for large and small animals.", address: "502 S County Rd", phone: "(402) 656-4465", website: "https://www.plymouthvetclinic.com" },
  { name: "P-Town Fitness", category: "Health & Wellness", desc: "24-hour gym and fitness facility.", address: "304 N Madison Ave", phone: "(402) 239-3838", website: "https://www.facebook.com/PTownFitness" },
  { name: "Prairie Wellness Collective", category: "Health & Wellness", desc: "Chiropractic and wellness care.", address: "322 E Main St", phone: "(402) 806-0391", website: "https://prairiewellnesscollective.com" },
  { name: "Schultis Seed & Consulting, Inc.", category: "Agriculture & Farming", desc: "Seed sales and agricultural consulting.", address: "72340 573rd Ave", phone: "(402) 239-5673" },
  { name: "Titan Dirtworks LLC", category: "Construction & Trades", desc: "Dirt work and earthmoving services.", address: "57703 723rd Rd", phone: "(402) 230-0541", website: "https://www.titandirtworks.com" },
  { name: "US Post Office", category: "Services", desc: "United States Postal Service.", address: "102 E Main St", phone: "(402) 656-3355", website: "https://www.usps.com" },
  { name: "We-Design Manufacturing & Construction", category: "Construction & Trades", desc: "Manufacturing of Dempsters spreaders and construction products.", address: "101 E Main St", phone: "(402) 656-3100", website: "https://www.we-design.com" },
  { name: "Wells Implement", category: "Agriculture & Farming", desc: "Farm equipment dealer — sales, parts, and service.", address: "101 N Madison Ave", phone: "(402) 656-4435", website: "http://www.wellsimplement.com" },
  { name: "West End Farm", category: "Agriculture & Farming", desc: "Family farm operation.", address: "57574 722nd Rd", phone: "(402) 230-8032", website: "https://www.westendfarmne.com" },
  { name: "Whispering Acres Trails & Treasures", category: "Arts & Recreation", desc: "Equine-assisted learning center for children and adults.", address: "57053 PWF Rd, Jansen, NE", phone: "(402) 300-1191", website: "http://www.whisperingacres.org" },
];

const categoryColors = {
  "Agriculture & Farming": "bg-[#475569]/10 text-[#475569]",
  "Automotive": "bg-[#2563eb]/15 text-[#1d4ed8]",
  "Beauty & Salon": "bg-[#1e3a5f]/8 text-[#1e3a5f]/70",
  "Construction & Trades": "bg-[#1e3a5f]/8 text-[#1e3a5f]/70",
  "Financial Services": "bg-[#475569]/10 text-[#475569]",
  "Food & Dining": "bg-[#2563eb]/15 text-[#1d4ed8]",
  "Health & Wellness": "bg-[#1e3a5f]/8 text-[#1e3a5f]/70",
  "Retail & Shops": "bg-[#3b82f6]/15 text-[#2563eb]",
  "Services": "bg-[#64748b]/10 text-[#64748b]",
  "Arts & Recreation": "bg-[#2563eb]/15 text-[#1d4ed8]",
};

export default function Businesses() {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  const filtered = businesses.filter((b) => {
    const matchesSearch = b.name.toLowerCase().includes(search.toLowerCase()) ||
      b.desc?.toLowerCase().includes(search.toLowerCase());
    const matchesCat = filter === "All" || b.category === filter;
    return matchesSearch && matchesCat;
  });

  return (
    <div className="bg-[#F8FAFC] text-[#1e3a5f] min-h-screen">
      <Navbar />
      <main className="pt-16 lg:pt-20">
        <PageHeader
          contentKey="businesses"
          eyebrow="Businesses"
          title="Shop Local in Plymouth"
          subtitle="Support the farmers, shops, services, and trades that keep our community strong."
        />

        <section className="py-16 lg:py-24 relative">
          <div className="plat-grid absolute inset-0 pointer-events-none" />
          <div className="relative max-w-7xl mx-auto px-[4vw] lg:px-[8vw]">
            <div className="grid sm:grid-cols-2 gap-4 mb-10">
              <div className="rounded-2xl overflow-hidden h-48 lg:h-64">
                <img src="https://media.base44.com/images/public/6a42d4792fba96a6b80eb92d/e2b5ec58e_MainStreet.jpg" alt="Plymouth main street" className="w-full h-full object-cover" />
              </div>
              <div className="rounded-2xl overflow-hidden h-48 lg:h-64">
                <img src="https://media.base44.com/images/public/6a42d4792fba96a6b80eb92d/625ed6ed8_PlymouthArialPicture2.jpg" alt="Aerial view of Plymouth, Nebraska" className="w-full h-full object-cover" />
              </div>
            </div>
            {/* Search & Filters */}
            <div className="mb-10">
              <div className="relative mb-6">
                <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#1e3a5f]/30" />
                <input
                  type="text"
                  placeholder="Search businesses…"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full pl-12 pr-4 py-3.5 rounded-xl bg-white border border-[#1e3a5f]/8 text-[#1e3a5f] placeholder:text-[#1e3a5f]/30 text-sm focus:outline-none focus:border-[#2563eb] focus:ring-2 focus:ring-[#2563eb]/20 transition-all"
                />
              </div>
              <div className="flex flex-wrap gap-2">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setFilter(cat)}
                    className={`px-4 py-2 rounded-full text-xs font-medium transition-all duration-200 ${
                      filter === cat
                        ? "bg-[#2563eb] text-white"
                        : "bg-[#1e3a5f]/5 text-[#1e3a5f]/60 hover:bg-[#1e3a5f]/8"
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <p className="text-sm text-[#1e3a5f]/40 mb-6">
              {filtered.length} {filtered.length === 1 ? "business" : "businesses"} found
            </p>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {filtered.map((b, i) => (
                <motion.div
                  key={b.name}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.03 }}
                  className="p-5 rounded-2xl border border-[#1e3a5f]/6 bg-white/60 hover:bg-white hover:shadow-md hover:shadow-[#2563eb]/8 transition-all duration-200 group"
                >
                  <div className="flex items-start gap-3 mb-3">
                    <div className="w-10 h-10 rounded-lg bg-[#2563eb]/10 flex items-center justify-center flex-shrink-0">
                      <Store size={18} className="text-[#1d4ed8]" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-heading font-semibold text-[#1e3a5f] text-sm leading-snug group-hover:text-[#2563eb] transition-colors">
                        {b.name}
                      </h3>
                      <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full mt-1.5 inline-block ${categoryColors[b.category]}`}>
                        {b.category}
                      </span>
                    </div>
                  </div>
                  {b.desc && (
                    <p className="text-[#1e3a5f]/50 text-xs leading-relaxed mb-3">{b.desc}</p>
                  )}
                  {(b.address || b.phone || b.website) && (
                    <div className="pt-3 border-t border-[#1e3a5f]/6 space-y-1.5">
                      {b.address && (
                        <div className="flex items-start gap-1.5">
                          <MapPin size={12} className="text-[#475569] mt-0.5 flex-shrink-0" />
                          <span className="text-[#1e3a5f]/50 text-xs leading-snug">{b.address}</span>
                        </div>
                      )}
                      {b.phone && (
                        <a href={`tel:+1${b.phone.replace(/\D/g, "")}`} className="flex items-start gap-1.5 hover:text-[#2563eb] transition-colors">
                          <Phone size={12} className="text-[#475569] mt-0.5 flex-shrink-0" />
                          <span className="text-[#1e3a5f]/50 text-xs leading-snug">{b.phone}</span>
                        </a>
                      )}
                      {b.website && (
                        <a href={b.website} target="_blank" rel="noopener noreferrer" className="flex items-start gap-1.5 hover:text-[#2563eb] transition-colors">
                          <Globe size={12} className="text-[#475569] mt-0.5 flex-shrink-0" />
                          <span className="text-[#1e3a5f]/50 text-xs leading-snug truncate">{b.website.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "")}</span>
                        </a>
                      )}
                    </div>
                  )}
                </motion.div>
              ))}
            </div>

            {filtered.length === 0 && (
              <div className="text-center py-16">
                <Store size={40} className="text-[#1e3a5f]/15 mx-auto mb-4" />
                <p className="text-[#1e3a5f]/40 text-sm">No businesses match your search.</p>
              </div>
            )}
          </div>
        </section>

        <section className="py-16 bg-[#F1F5F9] relative">
          <div className="plat-grid absolute inset-0 pointer-events-none" />
          <div className="relative max-w-7xl mx-auto px-[4vw] lg:px-[8vw]">
            <div className="rounded-2xl bg-[#1e3a5f] text-[#F8FAFC] p-8 lg:p-10 flex flex-col lg:flex-row items-center justify-between gap-6">
              <div>
                <h2 className="font-heading text-2xl lg:text-3xl font-bold mb-2">
                  Are you a Plymouth business?
                </h2>
                <p className="text-[#F8FAFC]/60">
                  Get listed or update your information — contact the Village Clerk.
                </p>
              </div>
              <a
                href="mailto:plymouthclerk@diodecom.net"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#2563eb] text-white font-semibold text-sm hover:bg-[#1e40af] transition-colors whitespace-nowrap"
              >
                Contact Village Hall
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}