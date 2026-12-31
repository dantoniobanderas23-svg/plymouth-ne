import { useEffect, useState } from "react";
import { base44 } from "@/api/base44Client";

let cache = null;
let inflight = null;

export function loadSiteContent() {
  if (cache) return Promise.resolve(cache);
  if (!inflight) {
    inflight = base44.entities.SiteContent.list({ limit: 200 })
      .then((page) => {
        cache = page.items || [];
        return cache;
      })
      .catch(() => {
        cache = [];
        return cache;
      });
  }
  return inflight;
}

export function refreshSiteContent() {
  cache = null;
  inflight = null;
}

export function useSiteContent() {
  const [items, setItems] = useState(cache || []);

  useEffect(() => {
    let active = true;
    loadSiteContent().then((list) => {
      if (active) setItems(list);
    });
    return () => {
      active = false;
    };
  }, []);

  const get = (key) => items.find((item) => item.key === key) || null;
  return { get, items };
}

const CONTACT_DEFAULTS = {
  street: "313 East Main Street",
  city: "Plymouth, NE 68424",
  phone: "(402) 656-3430",
  email: "plymouthclerk@diodecom.net",
  hours: "Mon–Thu, 7:30 AM – 6:00 PM",
};

export function useSiteContact() {
  const { get } = useSiteContent();
  const record = get("site_contact");
  const lines = (record?.body || "")
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);

  return {
    street: lines[0] || CONTACT_DEFAULTS.street,
    city: lines[1] || CONTACT_DEFAULTS.city,
    phone: lines[2] || CONTACT_DEFAULTS.phone,
    email: lines[3] || CONTACT_DEFAULTS.email,
    hours: lines[4] || CONTACT_DEFAULTS.hours,
  };
}

export function lines(value, fallback = []) {
  const list = (value || "")
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);
  return list.length ? list : fallback;
}

export function paragraphs(value, fallback = []) {
  const list = (value || "")
    .split(/\n\s*\n/)
    .map((part) => part.trim())
    .filter(Boolean);
  return list.length ? list : fallback;
}