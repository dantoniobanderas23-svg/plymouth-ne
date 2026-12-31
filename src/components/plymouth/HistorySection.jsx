import React from "react";
import { Landmark } from "lucide-react";

const WELCOME_SIGN = "https://media.base44.com/images/public/6a42d4792fba96a6b80eb92d/c44a240cc_Welcomesign.jpg";
const HISTORICAL_MARKER = "https://media.base44.com/images/public/6a42d4792fba96a6b80eb92d/ed5c8b832_download-1.jpg";
const GATLING_GUN = "https://media.base44.com/images/public/6a42d4792fba96a6b80eb92d/9090c3326_PlymouthHistoricalGattlenGun.jpg";

const historyChapters = [
  {
    year: "1871",
    title: "A Colony of Conscience",
    body: "In the summer of 1871, a group of promoters led by Rev. D.E. Jones—a Congregational minister and land agent for the Burlington and Missouri Railroad Company—set out to establish a unique settlement in Jefferson County. Envisioned as a \"colony of conscience\" patterned after Plymouth, Massachusetts, the town was built on strict moral foundations. Early promotional literature specifically sought settlers of unblemished character, explicitly banning the sale of liquor and ensuring that \"Old\" Plymouth would never host a saloon. By September 1872, the official town plat was filed, and the burgeoning community rapidly established a post office, general store, schoolhouse, and First Plymouth Congregational Church.",
  },
  {
    year: "1870s",
    title: "Pioneer Enterprise and Growth",
    body: "Blessed with the rich, fertile soils of the Cub Creek Valley, early Plymouth quickly developed a thriving agricultural economy. As local farms produced yields beyond local needs, a diverse array of enterprise sprang up to support the community, including blacksmith shops, general merchandise stores, feed mills, and a cheese factory. The settlement attracted homesteaders from New England and the Midwest, alongside Canadian Mennonites and Prussian immigrants seeking religious freedom and economic opportunity. Together, these early pioneers established an interdependent trade network where local merchants and farm families relied directly on one another to prosper.",
  },
  {
    year: "1892",
    title: "Railroads and Relocation",
    body: "Despite its early success, the ultimate survival of the town hinged on access to transportation. \"Old\" Plymouth was situated in a narrow creek bottom where steep uphill grades in both directions made it impossible for the Chicago, Rock Island & Pacific Railroad to construct a train siding. Lacking direct rail service for grain and livestock, the original settlement dwindled, fading away by 1890. The town was given a second chance in late 1892 when the Plymouth Townsite Company established a new site three miles north and one mile east on a divide between Cub and Dry Creeks. Incorporated in 1894, \"New\" Plymouth flourished around its new depot. While the original settlement was primarily English-speaking, the new village was largely settled by German-speaking families arriving from Canada, eastern states, and Europe, making German the predominant language spoken in town for its first quarter-century.",
  },
  {
    year: "Today",
    title: "Plymouth Today",
    body: "Over the decades, Plymouth adapted to changing times while maintaining its deep agricultural roots and strong community bond. Modern enterprise continues to center around agriculture and manufacturing, supported by cornerstone local entities like the Farmers Cooperative Elevator Company. Today, educational needs are served by the consolidated Tri County School District and St. Paul's Lutheran Parochial School, while active civic groups preserve cherished traditions. From its annual Veterans Day parade—celebrated continuously since 1947—to seasonal consignment sales and summer community gatherings, Plymouth remains a vibrant, enduring community on the Nebraska plains.",
  },
];

export default function HistorySection() {
  return (
    <section className="py-24 lg:py-32 bg-[#F1F5F9] relative overflow-hidden">
      <div className="plat-grid absolute inset-0 pointer-events-none" />
      <div className="relative max-w-7xl mx-auto px-[4vw] lg:px-[8vw]">
        {/* Hero */}
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center mb-20">
          <div className="relative rounded-2xl overflow-hidden shadow-xl">
            <img
              src={WELCOME_SIGN}
              alt="Plymouth Welcomes You sign on brick pillars"
              className="w-full h-[420px] object-cover"
            />
            <div className="absolute bottom-4 left-4 bg-[#1e3a5f] text-[#F8FAFC] rounded-xl px-5 py-3 shadow-lg">
              <span className="font-heading text-2xl font-bold">est. 1871</span>
            </div>
          </div>

          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-[#475569]/10 flex items-center justify-center">
                <Landmark size={20} className="text-[#475569]" />
              </div>
              <span className="text-[#475569] font-semibold tracking-[0.2em] uppercase text-sm">
                Our History
              </span>
            </div>
            <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-[#1e3a5f] tracking-tight mb-6">
              The History of Plymouth
            </h2>
            <p className="text-[#1e3a5f]/65 text-base leading-relaxed mb-8">
              From a moral colony on the prairie to a thriving agricultural community,
              Plymouth's story spans over 150 years of perseverance, faith, and community.
            </p>
            <div className="rounded-2xl overflow-hidden border border-[#1e3a5f]/10">
              <img
                src={HISTORICAL_MARKER}
                alt="Nebraska Historical Marker for Plymouth"
                className="w-full h-44 object-cover"
              />
            </div>
          </div>
        </div>

        {/* History Chapters */}
        <div className="space-y-8">
          {historyChapters.map((ch) => (
            <div key={ch.title} className="grid lg:grid-cols-[140px_1fr] gap-6 lg:gap-10 items-start">
              <div className="flex lg:flex-col items-baseline lg:items-start gap-2">
                <span className="font-heading text-2xl lg:text-3xl font-bold text-[#2563eb]">{ch.year}</span>
              </div>
              <div className="lg:border-l lg:border-[#1e3a5f]/10 lg:pl-10 pb-2">
                <h3 className="font-heading text-xl lg:text-2xl font-bold text-[#1e3a5f] mb-3">{ch.title}</h3>
                <p className="text-[#1e3a5f]/60 text-sm lg:text-base leading-relaxed">{ch.body}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Gatling Gun Spotlight */}
        <div className="mt-20 grid lg:grid-cols-2 gap-10 lg:gap-14 items-center">
          <div className="rounded-2xl overflow-hidden shadow-xl border border-[#1e3a5f]/10 order-2 lg:order-1">
            <img
              src={GATLING_GUN}
              alt="The Plymouth Gatling Gun"
              className="w-full h-[320px] object-cover"
            />
          </div>
          <div className="order-1 lg:order-2">
            <span className="text-[#475569] font-semibold tracking-[0.2em] uppercase text-sm block mb-3">
              Local Artifact
            </span>
            <h3 className="font-heading text-2xl lg:text-3xl font-bold text-[#1e3a5f] mb-5">
              The Plymouth Gatling Gun
            </h3>
            <div className="space-y-4 text-[#1e3a5f]/60 text-sm leading-relaxed">
              <p>
                In February 1915 an 1880 United States Navy Gatling Gun arrived in Plymouth,
                Nebraska, on board the Rock Island Railroad. The gun was given to the Plymouth
                Grand Army of the Republic (G.A.R.) Strain Post #201 by the War Department to be
                displayed as a war memorial.
              </p>
              <p>
                The first gun the local G.A.R. post received in 1911 was a one-pound Maxim
                Nordenfeldt gun that had served on the battleship Kentucky. In 1914, the War
                Department requested that this gun be returned to be re-deployed as an
                anti-airplane gun in anticipation of United States involvement in World War I.
                The 45-70 caliber Gatling gun was sent as a replacement from the Mare Island
                Naval Shipyard in California.
              </p>
              <p>
                The Plymouth G.A.R. Post dissolved in 1920 before a final decision was made on
                the location of the war memorial. From 1920–1960 the gun was stored in various
                locations around Plymouth including the town hall and the COOP. The gun was
                popular with many local boys who "fired" it by turning the crank when given the
                opportunity.
              </p>
              <p>
                In May 1960 the Plymouth town board approved a motion to loan the gun to the
                Jefferson County Historical Society. The gun is currently on display at the
                Fairbury City Museum.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}