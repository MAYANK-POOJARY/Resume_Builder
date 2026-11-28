"use client";

import { useState } from "react";
import Link from "next/link";
import { PDFViewer, pdf } from "@react-pdf/renderer";
import Button from "@/components/Button";
import ResumePDF from "@/components/pdf/ResumePDF";

function makeFileName(resume) {
  const source = resume.personalInfo.fullName?.trim() ? `${resume.personalInfo.fullName}-Resume` : resume.title;
  const safe = source.replace(/[^a-z0-9]+/gi, "-").replace(/^-|-$/g, "") || "Resume";
  return `${safe}.pdf`;
}

export default function PreviewScreen({ resume, editHref }) {
  const [downloading, setDownloading] = useState(false);
  const [error, setError] = useState("");

  async function handleDownload() {
    setError("");
    setDownloading(true);
    try {
      const blob = await pdf(<ResumePDF resume={resume} />).toBlob();
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = makeFileName(resume);
      link.click();
      URL.revokeObjectURL(url);
    } catch {
      setError("Couldn't create the PDF. Try again.");
    } finally {
      setDownloading(false);
    }
  }

  return (
    <div className="flex h-screen flex-col">
      <header className="border-b border-line bg-paper">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center gap-x-4 gap-y-3 px-6 py-4">
          <Link
            href={editHref}
            className="rounded-md border border-ink px-4 py-2 text-sm font-semibold hover:bg-ink/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
          >
            Back to editor
          </Link>
          <h1 className="min-w-0 flex-1 truncate font-display text-xl font-bold">{resume.title}</h1>
          {error && <p role="alert" className="text-sm text-error">{error}</p>}
          <Button type="button" onClick={handleDownload} disabled={downloading} className="px-4 py-2 text-sm">
            {downloading ? "Preparing…" : "Download PDF"}
          </Button>
        </div>
      </header>

      <div className="min-h-0 flex-1">
        <PDFViewer showToolbar={false} style={{ width: "100%", height: "100%", border: "none" }}>
          <ResumePDF resume={resume} />
        </PDFViewer>
      </div>
    </div>
  );
}