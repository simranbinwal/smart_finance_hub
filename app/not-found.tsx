import Link from "next/link";

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-screen max-w-3xl items-center px-4 py-10">
      <div className="panel w-full rounded-[32px] p-8 text-center">
        <div className="text-sm uppercase tracking-[0.22em] text-slate-500">404</div>
        <h1 className="section-title mt-3 text-4xl font-semibold">Asset not found</h1>
        <p className="mt-4 text-sm text-slate-600 dark:text-slate-300">
          The stock or page you requested is not in the current dataset.
        </p>
        <Link
          href="/dashboard"
          className="mt-6 inline-flex rounded-2xl bg-teal-500 px-5 py-3 text-sm font-semibold text-white"
        >
          Return to dashboard
        </Link>
      </div>
    </main>
  );
}
