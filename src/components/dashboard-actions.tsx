"use client";

import { useState } from "react";
import { Copy, Download, Send } from "lucide-react";
import { dashboardResponsesCsv, dashboardResponsesCsvFilename } from "@/lib/export/csv";
import type { DashboardExportData } from "@/lib/export/types";

export function DashboardActions({
  publicLink,
  dashboardLink,
  exportData,
}: {
  publicLink: string;
  dashboardLink?: string;
  exportData: DashboardExportData;
}) {
  const [copiedTarget, setCopiedTarget] = useState<"dashboard" | "rsvp" | null>(null);
  const fullLink = publicLink.startsWith("http") ? publicLink : `https://${publicLink}`;

  async function copyText(value: string, target: "dashboard" | "rsvp") {
    try {
      await navigator.clipboard.writeText(value);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = value;
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      textarea.remove();
    }
    setCopiedTarget(target);
    window.setTimeout(() => setCopiedTarget(null), 1800);
  }

  function exportCsv() {
    const csv = dashboardResponsesCsv(exportData);
    const url = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = dashboardResponsesCsvFilename(exportData);
    link.click();
    URL.revokeObjectURL(url);
  }

  async function shareInvitation() {
    const shareText = `Please RSVP for Mina & Joon: ${fullLink}`;
    if (navigator.share) {
      await navigator.share({ title: "Wedding RSVP", text: shareText, url: fullLink });
      return;
    }
    window.location.href = `mailto:?subject=Wedding RSVP&body=${encodeURIComponent(shareText)}`;
  }

  async function copyDashboardLink() {
    await copyText(dashboardLink ?? fullLink, "dashboard");
  }

  return (
    <>
      <button
        onClick={copyDashboardLink}
        className="inline-flex min-h-10 items-center justify-center gap-2 rounded-full bg-ink px-4 text-sm font-semibold text-ivory transition hover:bg-[#3a342d]"
      >
        <Copy size={16} />
        {copiedTarget === "dashboard" ? "Dashboard Link Copied" : "Copy Dashboard Link"}
      </button>
      <button
        onClick={() => copyText(fullLink, "rsvp")}
        className="inline-flex min-h-10 items-center justify-center gap-2 rounded-full border border-champagne/45 bg-ivory px-4 text-sm font-semibold text-ink transition hover:bg-linen"
      >
        <Copy size={16} />
        {copiedTarget === "rsvp" ? "RSVP Link Copied" : "Copy RSVP Link"}
      </button>
      <button
        onClick={exportCsv}
        className="inline-flex min-h-10 items-center justify-center gap-2 rounded-full border border-champagne/45 bg-ivory px-4 text-sm font-semibold text-ink transition hover:bg-linen"
      >
        <Download size={16} />
        Export CSV
      </button>
      <button
        onClick={shareInvitation}
        className="inline-flex min-h-10 items-center justify-center gap-2 rounded-full border border-champagne/45 bg-ivory px-4 text-sm font-semibold text-ink transition hover:bg-linen"
      >
        <Send size={16} />
        Share Invitation
      </button>
    </>
  );
}
