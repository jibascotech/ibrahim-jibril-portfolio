export default function ProjectDetailLoading() {
  return (
    <div
      className="mx-auto max-w-5xl animate-pulse px-4 py-14 sm:px-6 lg:px-8"
      aria-busy="true"
      aria-label="Loading project details"
    >
      <div className="h-4 w-44 rounded bg-slate-800/80" />
      <div className="mt-6 h-56 rounded-3xl border border-slate-800 bg-slate-900/70" />
      <div className="mt-8 grid gap-6 md:grid-cols-12">
        <div className="h-64 rounded-2xl border border-slate-800 bg-slate-900/60 md:col-span-7" />
        <div className="h-64 rounded-2xl border border-slate-800 bg-slate-900/60 md:col-span-5" />
      </div>
    </div>
  );
}
