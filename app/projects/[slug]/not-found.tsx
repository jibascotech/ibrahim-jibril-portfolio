import Link from "next/link";
import { ArrowLeft, FolderSearch } from "lucide-react";

export default function ProjectNotFound() {
  return (
    <div className="mx-auto flex min-h-[60vh] max-w-2xl flex-col items-center justify-center px-4 py-20 text-center">
      <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-violet-500/30 bg-violet-500/15 text-violet-300">
        <FolderSearch className="h-7 w-7" aria-hidden="true" />
      </div>
      <h1 className="mt-6 text-3xl font-bold text-white">Project Not Found</h1>
      <p className="mt-3 text-sm leading-relaxed text-slate-400 sm:text-base">
        The requested project entry does not exist or its slug has changed.
        Browse all portfolio and reference entries below.
      </p>
      <div className="mt-7 flex flex-wrap justify-center gap-3">
        <Link
          href="/projects"
          className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:from-violet-500 hover:to-blue-500"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Browse All Projects</span>
        </Link>
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-xl border border-slate-700 px-5 py-2.5 text-sm font-medium text-slate-200 transition hover:bg-slate-800"
        >
          <span>Return Home</span>
        </Link>
      </div>
    </div>
  );
}
