"use client";

import Link from "next/link";
import type { Route } from "next";
import { usePathname } from "next/navigation";
import { SearchCommand } from "@/components/ui/search-command";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { cn } from "@/lib/utils/class-names";

const links: Array<{ href: Route; label: string }> = [
  { href: "/dashboard", label: "Dashboard" },
  { href: "/stocks", label: "Stocks" },
  { href: "/news", label: "News" },
  { href: "/currency", label: "Currency" },
  { href: "/crypto", label: "Crypto" },
  { href: "/tools", label: "Tools" },
  { href: "/alerts", label: "Alerts" },
  { href: "/admin", label: "Admin" }
];

type AppShellProps = {
  children: React.ReactNode;
};

export function AppShell({ children }: AppShellProps) {
  const currentPath = usePathname();

  return (
    <div className="grid min-h-screen lg:grid-cols-[280px_1fr]">
      <aside className="panel grid-pattern sticky top-0 hidden min-h-screen border-r border-slate-200/10 p-6 lg:block">
        <div className="flex h-full flex-col">
          <Link href="/" className="mb-10">
            <div className="text-xs uppercase tracking-[0.32em] text-slate-500">
              Smart Finance Hub
            </div>
            <div className="section-title mt-2 text-3xl font-semibold">
              Market clarity with a personal edge.
            </div>
          </Link>

          <nav className="space-y-2">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "block rounded-2xl px-4 py-3 text-sm font-medium transition",
                  currentPath === link.href || currentPath.startsWith(`${link.href}/`)
                    ? "bg-teal-500 text-white"
                    : "text-slate-600 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-900/80"
                )}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="panel mt-auto rounded-3xl p-5">
            <div className="text-sm font-semibold">Live-ready architecture</div>
            <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
              Demo data is active now, and the service layer is organized so you can plug
              real stock, news, currency, and crypto APIs into one place.
            </p>
          </div>
        </div>
      </aside>

      <main className="relative">
        <div className="absolute inset-0 -z-10 opacity-60 dark:opacity-100">
          <div className="absolute left-[-120px] top-12 h-64 w-64 rounded-full bg-orange-500/10 blur-3xl" />
          <div className="absolute right-0 top-48 h-80 w-80 rounded-full bg-teal-400/10 blur-3xl" />
        </div>

        <div className="mx-auto flex min-h-screen max-w-7xl flex-col px-4 py-4 sm:px-6 lg:px-10">
          <header className="panel mb-6 flex flex-col gap-4 rounded-[28px] p-4 md:flex-row md:items-center md:justify-between">
            <div className="flex items-center gap-3 lg:hidden">
              <Link href="/" className="section-title text-xl font-semibold">
                Smart Finance Hub
              </Link>
            </div>
            <SearchCommand />
            <ThemeToggle />
          </header>
          {children}
        </div>
      </main>
    </div>
  );
}
