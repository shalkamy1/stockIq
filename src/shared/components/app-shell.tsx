"use client";

import type * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { BarChart3, GitCompareArrows, Moon, Search, Sun, ArrowLeft, LogIn, LogOut } from "lucide-react";
import { useTheme } from "@/shared/components/theme-provider";
import { useAuth } from "@/shared/context/AuthContext";
import { cn } from "@/shared/lib/format";

const nav = [
  { href: "/", label: "Search", icon: Search },
  { href: "/compare", label: "Compare", icon: GitCompareArrows },
];

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { theme, toggleTheme } = useTheme();

  // Hide the global shell header on the landing page since it has its own customized landing header.
  const isLanding = pathname === "/";

  return (
    <div className="min-h-screen bg-slate-50 text-slate-950 transition-colors duration-300 dark:bg-black dark:text-white">
      {/* ── Global Header (only shown on sub-pages) ─────────────────────────────────── */}
      {!isLanding && (
        <header className="border-b border-slate-200/60 bg-white/80 backdrop-blur-md dark:border-white/[0.06] dark:bg-black/80">
          <div className="mx-auto flex max-w-[1400px] items-center justify-between px-6 py-3">
            {/* Left side: Back to home link */}
            <Link href="/" className="group flex items-center gap-2.5 text-xs font-semibold uppercase tracking-wider text-slate-600 hover:text-slate-950 dark:text-slate-400 dark:hover:text-white">
              <span className="grid h-8 w-8 place-items-center rounded-lg border border-slate-200 bg-white shadow-sm transition-all group-hover:border-slate-300 dark:border-white/[0.08] dark:bg-white/[0.02] dark:group-hover:border-white/20">
                <ArrowLeft size={14} />
              </span>
              <span>StockIQ</span>
            </Link>

            {/* Right side: Navigation, Auth & theme toggle */}
            <div className="flex items-center gap-2">
              {nav.map((item) => {
                const Icon = item.icon;
                const active =
                  item.href === "/"
                    ? pathname.startsWith("/analysis")
                    : pathname.startsWith(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={cn(
                      "flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold uppercase tracking-wider transition-all duration-200",
                      active
                        ? "bg-blue-500/10 text-blue-600 dark:bg-blue-500/15 dark:text-blue-300"
                        : "text-slate-600 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-white/[0.04] dark:hover:text-slate-200"
                    )}
                  >
                    <Icon size={13} />
                    {item.label}
                  </Link>
                );
              })}

              <div className="h-4 w-px bg-slate-200 dark:bg-white/[0.08] mx-1" />

              {/* User Profile / Auth Control */}
              <HeaderAuthControls />

              <button
                onClick={toggleTheme}
                className="grid h-8 w-8 place-items-center rounded-lg border border-slate-200 text-slate-500 transition-colors hover:bg-slate-50 dark:border-white/10 dark:text-slate-400 dark:hover:bg-white/[0.04]"
                aria-label="Toggle theme"
              >
                {theme === "dark" ? <Moon size={14} /> : <Sun size={14} />}
              </button>
            </div>
          </div>
        </header>
      )}

      {/* ── Main content ───────────────────────────────── */}
      <main>{children}</main>
    </div>
  );
}

function HeaderAuthControls() {
  const { user, isAuthenticated, logout, openAuthModal } = useAuth();

  if (isAuthenticated && user) {
    return (
      <div className="flex items-center gap-2">
        <span className="hidden text-xs font-medium text-slate-600 dark:text-slate-300 md:inline">
          {user.full_name || user.email.split("@")[0]}
        </span>
        <button
          onClick={logout}
          className="flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white/50 px-2.5 py-1 text-xs font-semibold text-slate-700 hover:bg-slate-100 hover:text-slate-900 dark:border-white/10 dark:bg-white/[0.03] dark:text-slate-300 dark:hover:bg-white/[0.08] dark:hover:text-white transition-all"
        >
          <LogOut size={13} />
          <span>Logout</span>
        </button>
      </div>
    );
  }

  return (
    <button
      onClick={() => openAuthModal("login")}
      className="flex items-center gap-1.5 rounded-lg bg-blue-600 px-3 py-1 text-xs font-semibold text-white shadow-sm shadow-blue-600/30 hover:bg-blue-500 transition-all"
    >
      <LogIn size={13} />
      <span>Sign In</span>
    </button>
  );
}
