import React from "react";
import DocumentsManager from "@/components/admin/DocumentsManager";

export default function AdminAgendas() {
  return (
    <DocumentsManager
      type="agenda"
      title="Meeting Agendas"
      subtitle="Upload the agenda for each Village Board meeting. Published agendas appear on the Government page, newest first."
    />
  );
}