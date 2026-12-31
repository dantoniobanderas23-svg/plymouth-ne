import React from "react";
import { Link } from "react-router-dom";
import { useSiteContact } from "@/hooks/useSiteContent";

const quickLinks = [
  { label: "Village Board", path: "/government" },
  { label: "Utility Rates", path: "/utilities" },
  { label: "Community", path: "/community" },
  { label: "Local Businesses", path: "/businesses" },
  { label: "Events", path: "/events" },
  { label: "Employment", path: "/employment" },
];

const aboutLinks = [
  { label: "Village Services", path: "/utilities" },
  { label: "Parks & Worship", path: "/community" },
  { label: "Contact Village Hall", path: "/contact" },
  { label: "Home", path: "/" },
];

export default function Footer() {
  const contact = useSiteContact() || {};
  const phoneHref = contact.phone
    ? `tel:${String(contact.phone).replace(/[^\d+]/g, "")}`
    : null;

  return (
    <footer className="bg-[#1e3a5f] text-[#F8FAFC] pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-[4vw] lg:px-[8vw]">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-[#F8FAFC]/10">
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <img
                src="https://media.base44.com/images/public/6a42d4792fba96a6b80eb92d/b5283448f_ChatGPTImageJul10202603_42_35PM.png"
                alt="Village of Plymouth logo"
                className="w-12 h-12 object-contain"
              />
              <div>
                <span className="font-heading font-semibold text-base block">
                  Plymouth
                </span>
                <span className="text-[10px] text-[#F8FAFC]/40 tracking-widest uppercase">
                  Nebraska · 68424
                </span>
              </div>
            </div>
            <p className="text-sm text-[#F8FAFC]/40 leading-relaxed">
              The official website of the Village of Plymouth, Jefferson County,
              Nebraska. Serving our community with transparency and care.
            </p>
          </div>

          <div>
            <h4 className="font-heading font-semibold text-sm mb-4 text-[#2563eb]">
              Quick Links
            </h4>
            <ul className="space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.path}
                    className="text-sm text-[#F8FAFC]/50 hover:text-[#F8FAFC] transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-heading font-semibold text-sm mb-4 text-[#2563eb]">
              Explore
            </h4>
            <ul className="space-y-2.5">
              {aboutLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.path}
                    className="text-sm text-[#F8FAFC]/50 hover:text-[#F8FAFC] transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-heading font-semibold text-sm mb-4 text-[#2563eb]">
              Village Hall
            </h4>
            <ul className="space-y-2.5 text-sm text-[#F8FAFC]/50">
              {contact.street && <li>{contact.street}</li>}
              {contact.city && <li>{contact.city}</li>}
              {contact.phone && (
                <li>
                  {phoneHref ? (
                    <a
                      href={phoneHref}
                      className="hover:text-[#F8FAFC] transition-colors"
                    >
                      {contact.phone}
                    </a>
                  ) : (
                    contact.phone
                  )}
                </li>
              )}
              {contact.email && (
                <li>
                  <a
                    href={`mailto:${contact.email}`}
                    className="hover:text-[#F8FAFC] transition-colors break-all"
                  >
                    {contact.email}
                  </a>
                </li>
              )}
              {contact.hours && <li>{contact.hours}</li>}
            </ul>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between pt-8 gap-4">
          <p className="text-xs text-[#F8FAFC]/30">
            © {new Date().getFullYear()} Village of Plymouth, Nebraska. All
            rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link
              to="/admin"
              className="text-xs text-[#F8FAFC]/30 hover:text-[#F8FAFC]/60 transition-colors"
            >
              Staff Login
            </Link>
            <Link
              to="/contact"
              className="text-xs text-[#F8FAFC]/30 hover:text-[#F8FAFC]/60 transition-colors"
            >
              Privacy Policy
            </Link>
            <Link
              to="/contact"
              className="text-xs text-[#F8FAFC]/30 hover:text-[#F8FAFC]/60 transition-colors"
            >
              Accessibility
            </Link>
            <Link
              to="/government"
              className="text-xs text-[#F8FAFC]/30 hover:text-[#F8FAFC]/60 transition-colors"
            >
              Site Map
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
