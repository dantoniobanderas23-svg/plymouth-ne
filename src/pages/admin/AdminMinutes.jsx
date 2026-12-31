import React from "react";
import DocumentsManager from "@/components/admin/DocumentsManager";

export default function AdminMinutes() {
  return (
    <DocumentsManager
      type="minutes"
      title="Meeting Minutes"
      subtitle="Upload approved meeting minutes. Published minutes appear on the Government page, newest first."
    />
  );
}