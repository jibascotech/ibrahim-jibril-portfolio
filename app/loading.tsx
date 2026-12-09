export default function Loading() {
  return (
    <div
      className="mx-auto max-w-6xl animate-pulse px-4 py-20 sm:px-6 lg:px-8"
      aria-busy="true"
      aria-label="Loading portfolio content"
    >
      <div className="h-6 w-48 rounded-full bg-slate-800/80" />
      <div className="mt-6 h-12 w-3/4 max-w-xl rounded-2xl bg-slate-800/80" />
      <div className="mt-4 h-5 w-2/3 max-w-lg rounded-lg bg-slate-800/60" />
      <div className="mt-12 grid gap-6 md:grid-cols-3">
        <div className="h-64 rounded-2xl border border-slate-800 bg-slate-900/60" />
        <div className="h-64 rounded-2xl border border-slate-800 bg-slate-900/60" />
        <div className="h-64 rounded-2xl border border-slate-800 bg-slate-900/60" />
      </div>
    </div>
  );
}
