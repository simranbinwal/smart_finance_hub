import Link from "next/link";

export default function RegisterPage() {
  return (
    <main className="mx-auto flex min-h-screen max-w-7xl items-center px-4 py-10 sm:px-6 lg:px-10">
      <div className="grid w-full gap-6 lg:grid-cols-[1.05fr_0.95fr]">
        <section className="panel rounded-[32px] p-8">
          <div className="text-sm uppercase tracking-[0.22em] text-slate-500">Create account</div>
          <h1 className="section-title mt-3 text-4xl font-semibold">Start your finance workspace</h1>
          <form className="mt-8 grid gap-4">
            <input
              placeholder="Full name"
              className="rounded-2xl border border-slate-300/40 bg-white/70 px-4 py-3 dark:border-slate-700 dark:bg-slate-950/50"
            />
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
            <button className="rounded-2xl bg-orange-500 px-5 py-3 text-sm font-semibold text-white">
              Register
            </button>
          </form>
          <p className="mt-5 text-sm text-slate-500 dark:text-slate-400">
            Already have an account? <Link href="/auth/login" className="text-teal-500">Log in</Link>
          </p>
        </section>

        <section className="panel rounded-[32px] p-8">
          <div className="section-title text-3xl font-semibold">What you unlock</div>
          <div className="mt-6 space-y-4 text-sm leading-7 text-slate-600 dark:text-slate-300">
            <p>Saved favorite stocks, favorite currency pairs, preferred sectors, and a persistent watchlist.</p>
            <p>Personalized dashboard cards, smarter recommendations, and future notification delivery.</p>
            <p>Dark and light mode preference can also live with the user once the auth layer is connected.</p>
          </div>
        </section>
      </div>
    </main>
  );
}
