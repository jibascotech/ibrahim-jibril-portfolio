import { Download } from "lucide-react";
import { DEVELOPER_PROFILE } from "@/data/portfolio";

interface CvDownloadButtonProps {
  variant?: "primary" | "secondary" | "compact";
  className?: string;
}

export function CvDownloadButton({
  variant = "secondary",
  className = "",
}: CvDownloadButtonProps) {
  const baseStyles =
    variant === "compact"
      ? "inline-flex items-center gap-1.5 rounded-lg border border-slate-700/80 bg-slate-900/80 px-3 py-1.5 text-xs font-medium text-slate-200 transition hover:border-violet-500/50 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
      : variant === "primary"
        ? "inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-violet-950/40 transition hover:from-violet-500 hover:to-blue-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
        : "inline-flex items-center justify-center gap-2 rounded-xl border border-slate-700/80 bg-slate-900/70 px-5 py-3 text-sm font-semibold text-slate-200 transition hover:border-violet-500/50 hover:bg-slate-800/80 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400";

  return (
    <a
      href={DEVELOPER_PROFILE.cvPath}
      download={DEVELOPER_PROFILE.cvDownloadFilename}
      className={`${baseStyles} ${className}`}
      aria-label={`Download ${DEVELOPER_PROFILE.fullName} CV (PDF)`}
    >
      <Download className="h-4 w-4 text-violet-300" aria-hidden="true" />
      <span>{variant === "compact" ? "CV" : "Download CV"}</span>
    </a>
  );
}
