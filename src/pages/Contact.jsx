import React, { useState } from "react";
import { motion } from "framer-motion";
import Navbar from "@/components/plymouth/Navbar";
import Footer from "@/components/plymouth/Footer";
import PageHeader from "@/components/plymouth/PageHeader";
import { useSiteContact } from "@/hooks/useSiteContent";
import { MapPin, Phone, Clock, Mail, Send, CheckCircle, Printer } from "lucide-react";

export default function Contact() {
  const contact = useSiteContact();
  const [submitted, setSubmitted] = useState(false);

  const contactInfo = [
    {
      icon: MapPin,
      label: "Village Hall",
      value: `${contact.street}, ${contact.city}`,
      sub: "P.O. Box 313",
      href: `https://maps.google.com/?q=${encodeURIComponent(`${contact.street} ${contact.city}`)}`,
    },
    {
      icon: Phone,
      label: "Phone",
      value: contact.phone,
      sub: "Fax: (402) 656-3615",
      href: `tel:${contact.phone.replace(/[^\d+]/g, "")}`,
    },
    {
      icon: Clock,
      label: "Office Hours",
      value: contact.hours,
      href: null,
    },
    {
      icon: Clock,
      label: "Maintenance Hours",
      value: "Monday – Friday",
      sub: "7:00 AM – 3:30 PM",
      href: null,
    },
    {
      icon: Mail,
      label: "Email",
      value: contact.email,
      href: `mailto:${contact.email}`,
    },
  ];
  const [formData, setFormData] = useState({ name: "", email: "", subject: "", message: "" });

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: "", email: "", subject: "", message: "" });
    }, 4000);
  };

  return (
    <div className="bg-[#F8FAFC] text-[#1e3a5f] min-h-screen">
      <Navbar />
      <main className="pt-16 lg:pt-20">
        <PageHeader
          contentKey="contact"
          eyebrow="Contact"
          title="Village Hall"
          subtitle="Questions, concerns, or just want to say hello — the Village of Plymouth is here for you."
        />

        <section className="py-16 lg:py-24 relative">
          <div className="plat-grid absolute inset-0 pointer-events-none" />
          <div className="relative max-w-7xl mx-auto px-[4vw] lg:px-[8vw]">
            <div className="grid lg:grid-cols-5 gap-10">
              {/* Contact Info */}
              <div className="lg:col-span-2 space-y-4">
                {contactInfo.map((item) => {
                  const Wrapper = item.href ? "a" : "div";
                  return (
                    <Wrapper
                      key={item.label}
                      {...(item.href ? {
                        href: item.href,
                        target: item.href.startsWith("http") ? "_blank" : undefined,
                        rel: item.href.startsWith("http") ? "noopener noreferrer" : undefined,
                      } : {})}
                      className="flex items-start gap-4 p-5 rounded-xl bg-white/60 border border-[#1e3a5f]/6 hover:bg-white hover:shadow-md transition-all duration-200 block"
                    >
                      <div className="w-10 h-10 rounded-lg bg-[#475569]/10 flex items-center justify-center flex-shrink-0">
                        <item.icon size={18} className="text-[#475569]" />
                      </div>
                      <div className="min-w-0">
                        <span className="text-xs text-[#1e3a5f]/40 uppercase tracking-wider block">
                          {item.label}
                        </span>
                        <span className="text-[#1e3a5f] font-medium text-sm block mt-0.5 break-words">
                          {item.value}
                        </span>
                        {item.sub && (
                          <span className="text-[#1e3a5f]/40 text-xs block mt-0.5">
                            {item.sub}
                          </span>
                        )}
                      </div>
                    </Wrapper>
                  );
                })}

                <div className="p-5 rounded-xl bg-[#1e3a5f] text-[#F8FAFC]">
                  <h4 className="font-heading font-semibold text-sm mb-2">Emergency?</h4>
                  <p className="text-[#F8FAFC]/60 text-sm mb-3">
                    For emergencies, always dial 911 first. For non-emergency sheriff dispatch:
                  </p>
                  <a
                    href="tel:+14027292284"
                    className="inline-flex items-center gap-2 text-[#2563eb] font-semibold text-sm hover:text-[#60a5fa] transition-colors"
                  >
                    <Phone size={14} />
                    (402) 729-2284
                  </a>
                </div>
              </div>

              {/* Contact Form */}
              <div className="lg:col-span-3">
                <div className="bg-white rounded-2xl border border-[#1e3a5f]/6 p-6 lg:p-8 shadow-sm">
                  <h3 className="font-heading font-semibold text-[#1e3a5f] text-lg mb-6">
                    Send a Message
                  </h3>

                  {submitted ? (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="flex flex-col items-center justify-center py-16 text-center"
                    >
                      <CheckCircle size={48} className="text-[#475569] mb-4" />
                      <h4 className="font-heading font-semibold text-[#1e3a5f] text-lg mb-2">
                        Message Received
                      </h4>
                      <p className="text-[#1e3a5f]/50 text-sm">
                        Thank you! The Village Clerk will respond within 2 business days.
                      </p>
                    </motion.div>
                  ) : (
                    <form onSubmit={handleSubmit} className="space-y-5">
                      <div className="grid sm:grid-cols-2 gap-5">
                        <div>
                          <label className="text-xs font-medium text-[#1e3a5f]/50 uppercase tracking-wider block mb-2">
                            Name
                          </label>
                          <input
                            type="text"
                            required
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            className="w-full px-4 py-3 rounded-xl bg-[#F8FAFC] border border-[#1e3a5f]/8 text-[#1e3a5f] text-sm focus:outline-none focus:border-[#2563eb] focus:ring-2 focus:ring-[#2563eb]/20 transition-all"
                            placeholder="Your name"
                          />
                        </div>
                        <div>
                          <label className="text-xs font-medium text-[#1e3a5f]/50 uppercase tracking-wider block mb-2">
                            Email
                          </label>
                          <input
                            type="email"
                            required
                            value={formData.email}
                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                            className="w-full px-4 py-3 rounded-xl bg-[#F8FAFC] border border-[#1e3a5f]/8 text-[#1e3a5f] text-sm focus:outline-none focus:border-[#2563eb] focus:ring-2 focus:ring-[#2563eb]/20 transition-all"
                            placeholder="you@email.com"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="text-xs font-medium text-[#1e3a5f]/50 uppercase tracking-wider block mb-2">
                          Subject
                        </label>
                        <input
                          type="text"
                          required
                          value={formData.subject}
                          onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                          className="w-full px-4 py-3 rounded-xl bg-[#F8FAFC] border border-[#1e3a5f]/8 text-[#1e3a5f] text-sm focus:outline-none focus:border-[#2563eb] focus:ring-2 focus:ring-[#2563eb]/20 transition-all"
                          placeholder="What is this regarding?"
                        />
                      </div>

                      <div>
                        <label className="text-xs font-medium text-[#1e3a5f]/50 uppercase tracking-wider block mb-2">
                          Message
                        </label>
                        <textarea
                          required
                          rows={5}
                          value={formData.message}
                          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                          className="w-full px-4 py-3 rounded-xl bg-[#F8FAFC] border border-[#1e3a5f]/8 text-[#1e3a5f] text-sm focus:outline-none focus:border-[#2563eb] focus:ring-2 focus:ring-[#2563eb]/20 transition-all resize-none"
                          placeholder="How can we help?"
                        />
                      </div>

                      <button
                        type="submit"
                        className="w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-3.5 rounded-xl bg-[#2563eb] text-[#1e3a5f] font-semibold text-sm hover:bg-[#1e40af] transition-colors focus:outline-none focus:ring-4 focus:ring-[#2563eb]/40"
                      >
                        <Send size={16} />
                        Send Message
                      </button>
                    </form>
                  )}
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