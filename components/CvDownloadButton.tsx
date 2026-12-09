"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Download, FileText, Info, X } from "lucide-react";
import { DEVELOPER_PROFILE } from "@/data/portfolio";

interface CvDownloadButtonProps {
  variant?: "primary" | "secondary" | "compact";
  className?: string;
}

export function CvDownloadButton({
  variant = "secondary",
  className = "",
}: CvDownloadButtonProps) {
  const [showPlaceholderNotice, setShowPlaceholderNotice] = useState(false);

  useEffect(() => {
    if (!showPlaceholderNotice) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setShowPlaceholderNotice(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [showPlaceholderNotice]);

  const baseStyles =
    variant === "compact"
      ? "inline-flex items-center gap-1.5 rounded-lg border border-slate-700/80 bg-slate-900/80 px-3 py-1.5 text-xs font-medium text-slate-200 transition hover:border-violet-500/50 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
      : variant === "primary"
        ? "inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-violet-950/40 transition hover:from-violet-500 hover:to-blue-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
        : "inline-flex items-center justify-center gap-2 rounded-xl border border-slate-700/80 bg-slate-900/70 px-5 py-3 text-sm font-semibold text-slate-200 transition hover:border-violet-500/50 hover:bg-slate-800/80 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400";

  if (DEVELOPER_PROFILE.cvPath) {
    return (
      <a
        href={DEVELOPER_PROFILE.cvPath}
        download="ibrahim-jibril-cv.pdf"
        className={`${baseStyles} ${className}`}
      >
        <Download className="h-4 w-4" aria-hidden="true" />
        <span>Download CV</span>
      </a>
    );
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setShowPlaceholderNotice(true)}
        className={`${baseStyles} ${className}`}
        aria-haspopup="dialog"
        aria-expanded={showPlaceholderNotice}
      >
        <FileText className="h-4 w-4 text-violet-300" aria-hidden="true" />
        <span>{variant === "compact" ? "CV" : "Download CV"}</span>
      </button>

      {showPlaceholderNotice ? (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="cv-placeholder-title"
          onClick={() => setShowPlaceholderNotice(false)}
        >
          <div
            className="glass-panel relative w-full max-w-md rounded-2xl p-6 shadow-2xl shadow-black/60"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setShowPlaceholderNotice(false)}
              className="absolute right-4 top-4 rounded-lg p-1.5 text-slate-400 transition hover:bg-slate-800 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
              aria-label="Close CV notice"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl border border-violet-500/30 bg-violet-500/15 text-violet-300">
              <Info className="h-5 w-5" aria-hidden="true" />
            </div>

            <h3
              id="cv-placeholder-title"
              className="text-lg font-semibold text-slate-50"
            >
              CV Document Pending Upload
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-300">
              A verified CV PDF has not been attached yet. To prevent serving
              placeholder or inaccurate resume claims, direct PDF download is
              ready to activate once the verified CV is provided.
            </p>
            <div className="mt-4 rounded-xl border border-slate-800 bg-slate-950/70 p-3 font-mono text-xs text-slate-400">
              Expected asset path:{" "}
              <span className="text-violet-300">
                public{DEVELOPER_PROFILE.cvExpectedPublicPath}
              </span>
            </div>

            <div className="mt-5 flex justify-end gap-3">
              <Link
                href="/#contact"
                onClick={() => setShowPlaceholderNotice(false)}
                className="rounded-lg bg-gradient-to-r from-violet-600 to-blue-600 px-4 py-2 text-xs font-semibold text-white transition hover:from-violet-500 hover:to-blue-500"
              >
                Request CV via Contact
              </Link>
              <button
                type="button"
                onClick={() => setShowPlaceholderNotice(false)}
                className="rounded-lg border border-slate-700 px-4 py-2 text-xs font-medium text-slate-300 transition hover:bg-slate-800 hover:text-white"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
