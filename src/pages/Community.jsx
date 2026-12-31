import React from "react";
import Navbar from "@/components/plymouth/Navbar";
import Footer from "@/components/plymouth/Footer";
import PageHeader from "@/components/plymouth/PageHeader";
import {
  Trees, Flame, GraduationCap, Church, Landmark, Home, Clock, MapPin, Phone, ArrowUpRight, Globe,
} from "lucide-react";

const PARK_IMG = "https://media.base44.com/images/public/6a42d4792fba96a6b80eb92d/5d738bd37_generated_image.png";
const LEISURE_LAKE_IMG = "https://media.base44.com/images/public/6a42d4792fba96a6b80eb92d/86e45cc77_LeisureLake.jpg";
const CUB_CREEK_IMG = "https://media.base44.com/images/public/6a42d4792fba96a6b80eb92d/79cf9cc52_CubCreek.jpg";
const EAST_PARK_IMG = "https://media.base44.com/images/public/6a42d4792fba96a6b80eb92d/e83957648_EastPark.jpg";
const WEST_PARK_IMG = "https://media.base44.com/images/public/6a42d4792fba96a6b80eb92d/7614c3f3e_WestPark.jpg";
const SPLASH_PAD_IMG = "https://media.base44.com/images/public/6a42d4792fba96a6b80eb92d/f644fa141_Splashpad.jpg";
const POHLMANN_PARK_IMG = "https://media.base44.com/images/public/6a42d4792fba96a6b80eb92d/9d5fac2ab_PohlmannPark.jpg";
const TRI_COUNTY_IMG = "https://media.base44.com/images/public/6a42d4792fba96a6b80eb92d/b08eccf29_TriCountySchool.jpg";
const ST_PAULS_SCHOOL_IMG = "https://media.base44.com/images/public/6a42d4792fba96a6b80eb92d/4a111c4f4_StPaulsLutheranSchool.jpg";
const CEMETERY_IMG = "https://media.base44.com/images/public/6a42d4792fba96a6b80eb92d/cb90132d1_WoodLawnCemetery.jpg";
const HOUSING_IMG = "https://media.base44.com/images/public/6a42d4792fba96a6b80eb92d/d23193d13_MapleLeafHousing.jpg";

const parks = [
  { name: "East Park", desc: "Neighborhood green space for recreation and relaxation.", img: EAST_PARK_IMG },
  { name: "West Park", desc: "Open park area maintained by the Village Board.", img: WEST_PARK_IMG },
  { name: "Splash Pad", desc: "Seasonal water play area for children and families.", img: SPLASH_PAD_IMG },
  { name: "Leisure Lake", desc: "Local lake for fishing and quiet outdoor enjoyment.", img: LEISURE_LAKE_IMG },
  { name: "Cub Creek", desc: "Natural creek area on the edge of the village.", img: CUB_CREEK_IMG },
  { name: "Pohlmann Park", desc: "Community gathering space maintained by Eileen Pearson.", img: POHLMANN_PARK_IMG },
];

const worship = [
  {
    name: "St. Paul's Evangelical Lutheran Church",
    service: "Sunday Service: 10:00 a.m. — Central Time",
    address: "106 East Hwy 4, PO Box 21, Plymouth, NE 68424",
    phone: "402-656-3003",
    website: "https://www.stpaulsplymouth.org",
    img: "https://media.base44.com/images/public/6a42d4792fba96a6b80eb92d/45d754e7c_StPaulsevangelicallutheranchurch.jpg",
  },
  {
    name: "Peace United Methodist Church",
    service: "Sunday Service: 9:30 a.m. — Central Time",
    address: "103 E. Main, PO Box 400, Plymouth, NE 68424",
    phone: "402-656-4765",
    website: "https://www.greatplainsumc.org/churchdetail/311116",
    img: "https://media.base44.com/images/public/6a42d4792fba96a6b80eb92d/ffea8f0d4_PeaceUnitedMethodistchurch.jpg",
  },
  {
    name: "Peace Lutheran Church",
    service: "Sunday Service: 9:30 a.m. — Central Time",
    address: "72165 573rd Ave, Plymouth, NE 68424",
    phone: "402-656-4815",
    website: "https://peaceofplymouth.org",
    img: "https://media.base44.com/images/public/6a42d4792fba96a6b80eb92d/9d4bd1a72_generated_image.png",
  },
];

export default function Community() {
  return (
    <div className="bg-[#F8FAFC] text-[#1e3a5f] min-h-screen">
      <Navbar />
      <main className="pt-16 lg:pt-20">
        <PageHeader
          contentKey="community"
          eyebrow="Our Community"
          title="Life in Plymouth"
          subtitle="Parks, worship, schools, fire & rescue, and housing — the people and places that make Plymouth home."
        />

        {/* Parks & Recreation */}
        <section className="py-20 lg:py-28 relative">
          <div className="plat-grid absolute inset-0 pointer-events-none" />
          <div className="relative max-w-7xl mx-auto px-[4vw] lg:px-[8vw]">
            <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-xl bg-[#475569]/10 flex items-center justify-center">
                    <Trees size={20} className="text-[#475569]" />
                  </div>
                  <span className="text-[#475569] font-semibold tracking-[0.2em] uppercase text-2xl lg:text-3xl">
                    Parks & Recreation
                  </span>
                </div>
                <h2 className="font-heading text-3xl lg:text-4xl font-bold text-[#1e3a5f] tracking-tight mb-4">
                  Outdoor Spaces for Everyone
                </h2>
                <p className="text-[#1e3a5f]/60 leading-relaxed">
                  From quiet parks to the splash pad and Leisure Lake, Plymouth offers
                  spaces where families gather, children play, and neighbors connect
                  with the Nebraska outdoors.
                </p>
              </div>
              <div className="rounded-2xl overflow-hidden">
                <img src={SPLASH_PAD_IMG} alt="Plymouth splash pad and playground" className="w-full h-64 object-cover" />
              </div>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {parks.map((park) => (
                <div key={park.name} className="rounded-2xl border border-[#1e3a5f]/6 bg-white/50 overflow-hidden hover:shadow-md transition-all">
                  <div className="h-36 overflow-hidden">
                    <img src={park.img} alt={park.name} className="w-full h-full object-cover" />
                  </div>
                  <div className="p-5">
                    <h3 className="font-heading font-semibold text-[#1e3a5f] text-base mb-1">{park.name}</h3>
                    <p className="text-[#1e3a5f]/50 text-sm leading-relaxed">{park.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Fire & Rescue */}
        <section className="py-20 lg:py-28 bg-[#1e3a5f] text-[#F8FAFC]">
          <div className="max-w-7xl mx-auto px-[4vw] lg:px-[8vw]">
            <div className="grid lg:grid-cols-3 gap-8 items-center">
              <div className="lg:col-span-2">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-xl bg-[#2563eb]/15 flex items-center justify-center">
                    <Flame size={20} className="text-[#2563eb]" />
                  </div>
                  <span className="text-[#2563eb] font-semibold tracking-[0.2em] uppercase text-2xl lg:text-3xl">
                    Safety & Service
                  </span>
                </div>
                <h2 className="font-heading text-3xl lg:text-4xl font-bold tracking-tight mb-4">
                  Plymouth Fire & Rescue
                </h2>
                <p className="text-[#F8FAFC]/60 leading-relaxed max-w-xl">
                  Our dedicated volunteer fire and rescue team protects Plymouth and the
                  surrounding area. For emergencies, always dial 911. The team trains
                  regularly and stands ready to serve our community.
                </p>
              </div>
              <div className="p-6 rounded-2xl bg-[#F8FAFC]/8 border border-[#F8FAFC]/10">
                <p className="text-[#F8FAFC]/50 text-xs uppercase tracking-wider mb-1">Emergency</p>
                <a href="tel:911" className="font-heading text-4xl font-bold text-[#2563eb] block mb-4">
                  911
                </a>
                <p className="text-[#F8FAFC]/50 text-xs uppercase tracking-wider mb-1">
                  Jefferson County Sheriff
                </p>
                <a href="tel:+14027292284" className="text-[#F8FAFC] font-medium hover:text-[#2563eb] transition-colors">
                  (402) 729-2284
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Education */}
        <section className="py-20 lg:py-28 relative">
          <div className="plat-grid absolute inset-0 pointer-events-none" />
          <div className="relative max-w-7xl mx-auto px-[4vw] lg:px-[8vw]">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-[#475569]/10 flex items-center justify-center">
                <GraduationCap size={20} className="text-[#475569]" />
              </div>
              <span className="text-[#475569] font-semibold tracking-[0.2em] uppercase text-2xl lg:text-3xl">
                Education
              </span>
            </div>
            <h2 className="font-heading text-3xl lg:text-4xl font-bold text-[#1e3a5f] tracking-tight mb-6">
              Local Schools
            </h2>
            <div className="grid sm:grid-cols-2 gap-6 max-w-4xl">
              <div className="rounded-2xl border border-[#1e3a5f]/6 bg-white/50 overflow-hidden hover:shadow-lg transition-all">
                <div className="h-44 overflow-hidden">
                  <img src={TRI_COUNTY_IMG} alt="Tri County Public Schools" className="w-full h-full object-cover" />
                </div>
                <div className="p-6">
                  <h3 className="font-heading font-semibold text-[#1e3a5f] text-lg mb-2">
                    Tri County Public Schools
                  </h3>
                  <p className="text-[#1e3a5f]/50 text-sm leading-relaxed mb-4">
                    Public school serving Plymouth and the surrounding communities in the
                    Tri County district.
                  </p>
                  <div className="space-y-1.5 text-sm">
                    <div className="flex items-start gap-2">
                      <MapPin size={14} className="text-[#475569] mt-0.5 flex-shrink-0" />
                      <span className="text-[#1e3a5f]/65">72520 Highway 103, DeWitt, NE 68341</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <Phone size={14} className="text-[#475569] mt-0.5 flex-shrink-0" />
                      <a href="tel:+14026832015" className="text-[#1e3a5f]/65 hover:text-[#2563eb] transition-colors">(402) 683-2015</a>
                    </div>
                    <a href="https://www.tricountyschools.org" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-[#2563eb] font-semibold text-sm hover:gap-2 transition-all">
                      <Globe size={14} /> Visit Website
                    </a>
                  </div>
                </div>
              </div>
              <div className="rounded-2xl border border-[#1e3a5f]/6 bg-white/50 overflow-hidden hover:shadow-lg transition-all">
                <div className="h-44 overflow-hidden">
                  <img src={ST_PAULS_SCHOOL_IMG} alt="St. Paul's Lutheran School" className="w-full h-full object-cover" />
                </div>
                <div className="p-6">
                  <h3 className="font-heading font-semibold text-[#1e3a5f] text-lg mb-2">
                    St. Paul's Lutheran School
                  </h3>
                  <p className="text-[#1e3a5f]/50 text-sm leading-relaxed mb-4">
                    Faith-based education serving Plymouth families with a tradition of
                    academic excellence.
                  </p>
                  <div className="space-y-1.5 text-sm">
                    <div className="flex items-start gap-2">
                      <MapPin size={14} className="text-[#475569] mt-0.5 flex-shrink-0" />
                      <span className="text-[#1e3a5f]/65">108 E Hwy 4, Plymouth, NE 68424</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <Phone size={14} className="text-[#475569] mt-0.5 flex-shrink-0" />
                      <a href="tel:+14026564465" className="text-[#1e3a5f]/65 hover:text-[#2563eb] transition-colors">(402) 656-4465</a>
                    </div>
                    <a href="https://www.stpaulsplymouth.org" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-[#2563eb] font-semibold text-sm hover:gap-2 transition-all">
                      <Globe size={14} /> Visit Website
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Worship */}
        <section className="py-20 lg:py-28 bg-[#F1F5F9] relative">
          <div className="plat-grid absolute inset-0 pointer-events-none" />
          <div className="relative max-w-7xl mx-auto px-[4vw] lg:px-[8vw]">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-[#2563eb]/15 flex items-center justify-center">
                <Church size={20} className="text-[#1d4ed8]" />
              </div>
              <span className="text-[#1d4ed8] font-semibold tracking-[0.2em] uppercase text-2xl lg:text-3xl">
                Worship
              </span>
            </div>
            <h2 className="font-heading text-3xl lg:text-4xl font-bold text-[#1e3a5f] tracking-tight mb-6">
              Places of Worship
            </h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {worship.map((church) => (
                <div key={church.name} className="rounded-2xl border border-[#1e3a5f]/6 bg-white/60 hover:shadow-lg hover:shadow-[#2563eb]/10 transition-all overflow-hidden">
                  <div className="h-44 overflow-hidden">
                    <img src={church.img} alt={church.name} className="w-full h-full object-cover" />
                  </div>
                  <div className="p-6">
                    <h3 className="font-heading font-semibold text-[#1e3a5f] text-base mb-3 leading-snug">
                      {church.name}
                    </h3>
                    <div className="space-y-2 text-sm">
                      <div className="flex items-start gap-2">
                        <Clock size={14} className="text-[#475569] mt-0.5 flex-shrink-0" />
                        <span className="text-[#1e3a5f]/65">{church.service}</span>
                      </div>
                      <div className="flex items-start gap-2">
                        <MapPin size={14} className="text-[#475569] mt-0.5 flex-shrink-0" />
                        <span className="text-[#1e3a5f]/65">{church.address}</span>
                      </div>
                      {church.phone && (
                        <div className="flex items-start gap-2">
                          <Phone size={14} className="text-[#475569] mt-0.5 flex-shrink-0" />
                          <a href={`tel:+1${church.phone.replace(/\D/g, "")}`} className="text-[#1e3a5f]/65 hover:text-[#2563eb] transition-colors">
                            {church.phone}
                          </a>
                        </div>
                      )}
                      {church.website && (
                        <a href={church.website} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-[#2563eb] font-semibold text-sm hover:gap-2 transition-all pt-1">
                          <Globe size={14} /> Visit Website
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Cemetery & Housing */}
        <section className="py-20 lg:py-28 relative">
          <div className="plat-grid absolute inset-0 pointer-events-none" />
          <div className="relative max-w-7xl mx-auto px-[4vw] lg:px-[8vw]">
            <div className="grid lg:grid-cols-2 gap-8">
              <div className="rounded-2xl border border-[#1e3a5f]/6 bg-white/50 overflow-hidden hover:shadow-lg transition-all">
                <div className="h-48 overflow-hidden">
                  <img src={CEMETERY_IMG} alt="Woodlawn Cemetery" className="w-full h-full object-cover" />
                </div>
                <div className="p-8">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-xl bg-[#475569]/10 flex items-center justify-center">
                      <Landmark size={20} className="text-[#475569]" />
                    </div>
                    <span className="text-[#475569] font-semibold tracking-[0.2em] uppercase text-xl lg:text-2xl">
                      Cemetery
                    </span>
                  </div>
                  <h3 className="font-heading text-xl font-bold text-[#1e3a5f] mb-2">
                    Woodlawn Cemetery
                  </h3>
                  <p className="text-[#1e3a5f]/55 text-sm leading-relaxed mb-4">
                    Plymouth's historic cemetery, serving the community with dignity and care.
                    Contact the Village Office for burial and plot information.
                  </p>
                  <a href="tel:+14026563430" className="inline-flex items-center gap-2 text-[#2563eb] font-semibold text-sm hover:gap-3 transition-all">
                    <Phone size={14} />
                    (402) 656-3430
                  </a>
                </div>
              </div>

              <div className="rounded-2xl border border-[#1e3a5f]/6 bg-white/50 overflow-hidden hover:shadow-lg transition-all">
                <div className="h-48 overflow-hidden">
                  <img src={HOUSING_IMG} alt="Mapleleaf Housing" className="w-full h-full object-cover" />
                </div>
                <div className="p-8">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-xl bg-[#2563eb]/15 flex items-center justify-center">
                      <Home size={20} className="text-[#1d4ed8]" />
                    </div>
                    <span className="text-[#1d4ed8] font-semibold tracking-[0.2em] uppercase text-xl lg:text-2xl">
                      Housing
                    </span>
                  </div>
                  <h3 className="font-heading text-xl font-bold text-[#1e3a5f] mb-2">
                    Mapleleaf Housing
                  </h3>
                  <p className="text-[#1e3a5f]/55 text-sm leading-relaxed mb-4">
                    112 E. Maple St., Plymouth, NE 68424
                  </p>
                  <div className="flex flex-wrap gap-3">
                    <a href="tel:+14026563605" className="inline-flex items-center gap-2 text-[#2563eb] font-semibold text-sm hover:gap-3 transition-all">
                      <Phone size={14} />
                      402-656-3605
                    </a>
                    <a href="https://mapleleafhousing.yolasite.com" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-[#475569] font-semibold text-sm hover:gap-3 transition-all">
                      Visit Website
                      <ArrowUpRight size={14} />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}