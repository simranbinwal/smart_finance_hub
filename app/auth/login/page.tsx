import Link from "next/link";

export default function LoginPage() {
  return (
    <main className="mx-auto flex min-h-screen max-w-7xl items-center px-4 py-10 sm:px-6 lg:px-10">
      <div className="grid w-full gap-6 lg:grid-cols-[0.95fr_1.05fr]">
        <section className="panel rounded-[32px] p-8">
          <div className="text-sm uppercase tracking-[0.22em] text-slate-500">Login</div>
          <h1 className="section-title mt-3 text-4xl font-semibold">Welcome back</h1>
          <p className="mt-3 text-sm leading-7 text-slate-600 dark:text-slate-300">
            This screen is ready to connect to Prisma-backed auth and user sessions.
          </p>
          <form className="mt-8 grid gap-4">
            <input
              type="email"
              placeholder="Email"
              className="rounded-2xl border border-slate-300/40 bg-white/70 px-4 py-3 dark:border-slate-700 dark:bg-slate-950/50"
            />
            <input
              type="password"
              placeholder="Password"
              className="rounded-2xl border border-slate-300/40 bg-white/70 px-4 py-3 dark:border-slate-700 dark:bg-slate-950/50"
            />
            <button className="rounded-2xl bg-teal-500 px-5 py-3 text-sm font-semibold text-white">
              Sign in
            </button>
          </form>
          <p className="mt-5 text-sm text-slate-500 dark:text-slate-400">
            Need an account? <Link href="/auth/register" className="text-teal-500">Register here</Link>
          </p>
        </section>

        <section className="panel rounded-[32px] p-8">
          <div className="section-title text-3xl font-semibold">Why this matters</div>
          <div className="mt-6 space-y-4 text-sm leading-7 text-slate-600 dark:text-slate-300">
            <p>User accounts turn the product from a static dashboard into a platform with memory.</p>
            <p>Preferences, watchlists, alerts, and dashboard personalization all hang off this layer.</p>
            <p>The Prisma schema in this project already includes user, preferences, watchlist, and alert models.</p>
          </div>
        </section>
      </div>
    </main>
  );
}
