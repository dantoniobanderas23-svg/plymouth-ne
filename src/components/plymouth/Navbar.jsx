import React, { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { Link, useLocation } from "react-router-dom";

const navLinks = [
  { label: "Home", path: "/" },
  { label: "Community", path: "/community" },
  { label: "Government", path: "/government" },
  { label: "Utilities", path: "/utilities" },
  { label: "Businesses", path: "/businesses" },
  { label: "Events", path: "/events" },
  { label: "Employment", path: "/employment" },
  { label: "Forms", path: "/forms" },
  { label: "Contact", path: "/contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [time, setTime] = useState("");
  const location = useLocation();

  useEffect(() => {
    const update = () => {
      const now = new Date();
      setTime(
        now.toLocaleTimeString("en-US", {
          hour: "numeric",
          minute: "2-digit",
          hour12: true,
        })
      );
    };
    update();
    const id = setInterval(update, 30000);
    return () => clearInterval(id);
  }, []);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-[#F8FAFC]/95 backdrop-blur-md border-b border-[#2563eb]/20">
      <div className="max-w-7xl mx-auto px-[4vw] lg:px-[8vw]">
        <div className="flex items-center justify-between h-16 lg:h-20">
          <Link to="/" className="flex items-center gap-3 group">
            <img src="https://media.base44.com/images/public/6a42d4792fba96a6b80eb92d/b5283448f_ChatGPTImageJul10202603_42_35PM.png" alt="Village of Plymouth logo" className="w-11 h-11 object-contain transition-transform group-hover:scale-105" />
            <div className="leading-tight">
              <span className="font-heading font-semibold text-[#1e3a5f] text-base lg:text-lg tracking-tight">
                Plymouth
              </span>
              <span className="hidden sm:block text-[11px] text-[#475569] font-medium tracking-widest uppercase">
                Nebraska · 68424
              </span>
            </div>
          </Link>

          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => {
              const active = location.pathname === link.path;
              return (
                <Link
                  key={link.label}
                  to={link.path}
                  className={`px-2.5 py-2 text-[13px] font-medium rounded-lg transition-all duration-200 ${
                    active
                      ? "text-[#1e3a5f] bg-[#2563eb]/12"
                      : "text-[#1e3a5f]/60 hover:text-[#1e3a5f] hover:bg-[#1e3a5f]/4"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </div>

          <div className="flex items-center gap-3">
            <span className="hidden xl:flex items-center gap-2 text-xs text-[#1e3a5f]/40 font-mono">
              <span className="w-1.5 h-1.5 rounded-full bg-[#475569] animate-pulse" />
              {time} CT
            </span>
            <button
              onClick={() => setOpen(!open)}
              className="lg:hidden w-11 h-11 flex items-center justify-center rounded-lg hover:bg-[#1e3a5f]/5 transition-colors"
              aria-label="Toggle navigation"
            >
              {open ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </div>

      {open && (
        <div className="lg:hidden bg-[#F8FAFC] border-t border-[#2563eb]/10 pb-6">
          <div className="px-[4vw] pt-4 space-y-1">
            {navLinks.map((link) => {
              const active = location.pathname === link.path;
              return (
                <Link
                  key={link.label}
                  to={link.path}
                  onClick={() => setOpen(false)}
                  className={`block py-3 px-4 font-medium text-base rounded-lg transition-colors ${
                    active
                      ? "text-[#1e3a5f] bg-[#2563eb]/12"
                      : "text-[#1e3a5f]/70 hover:bg-[#2563eb]/8"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </div>
        </div>
      )}
    </nav>
  );
}