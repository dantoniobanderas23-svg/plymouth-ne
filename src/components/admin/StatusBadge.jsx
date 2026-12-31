import React from "react";

const styles = {
  published: "bg-[#16a34a]/10 text-[#15803d] border-[#16a34a]/20",
  draft: "bg-[#64748b]/10 text-[#475569] border-[#64748b]/20",
  open: "bg-[#16a34a]/10 text-[#15803d] border-[#16a34a]/20",
  filled: "bg-[#2563eb]/10 text-[#1d4ed8] border-[#2563eb]/20",
  closed: "bg-[#64748b]/10 text-[#475569] border-[#64748b]/20",
};

const labels = {
  published: "Published",
  draft: "Draft",
  open: "Open",
  filled: "Filled",
  closed: "Closed",
};

export default function StatusBadge({ status }) {
  return (
    <span className={`text-[10px] font-semibold uppercase tracking-wide px-2 py-1 rounded-full border whitespace-nowrap ${styles[status] || styles.draft}`}>
      {labels[status] || status}
    </span>
  );
}