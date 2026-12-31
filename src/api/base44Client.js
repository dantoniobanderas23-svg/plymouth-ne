const API_BASE = (import.meta.env.VITE_API_BASE_URL || "").replace(/\/$/, "");
async function fetchJson(url, fallback) { if (!API_BASE) return fallback; const r = await fetch(url); if (!r.ok) throw new Error(r.status); return r.json(); }
export const appClient = { entities: { MeetingDocument: { async filter(q = {}, opt = {}) { const d = await fetchJson(`${API_BASE}/api/meeting-documents`, { items: [] }); const items = (Array.isArray(d) ? d : d.items || []).filter(x => Object.entries(q).every(([k,v]) => x?.[k] === v)); return { items: items.slice(0, opt.limit ?? items.length) }; } } } };
export const base44 = appClient;
