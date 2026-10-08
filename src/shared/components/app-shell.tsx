"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Activity, ArrowLeft, GitCompareArrows, LogIn, LogOut, Menu, Moon, Search, Sun, X } from "lucide-react";
import { useTheme } from "@/shared/components/theme-provider";
import { useAuth } from "@/shared/context/AuthContext";
import { cn } from "@/shared/lib/format";

const nav = [
  { href: "/", label: "Search", icon: Search },
  { href: "/compare", label: "Compare", icon: GitCompareArrows },
  { href: "/dashboard", label: "Live Feed", icon: Activity },
];

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { theme, toggleTheme } = useTheme();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Hide the global shell header on the landing page since it has its own customized landing header.
  const isLanding = pathname === "/";

  return (
    <div className="min-h-screen bg-slate-50 text-slate-950 transition-colors duration-300 dark:bg-black dark:text-white">
      {/* ── Global Header (only shown on sub-pages) ─────────────────────────────────── */}
      {!isLanding && (
        <header className="sticky top-0 z-40 border-b border-slate-200/60 bg-white/80 backdrop-blur-md dark:border-white/[0.06] dark:bg-black/80">
          <div className="mx-auto flex max-w-[1400px] items-center justify-between px-4 py-3 sm:px-6">
            {/* Left side: Back to home link */}
            <Link href="/" className="group flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-600 hover:text-slate-950 dark:text-slate-400 dark:hover:text-white">
              <span className="grid h-8 w-8 place-items-center rounded-lg border border-slate-200 bg-white shadow-sm transition-all group-hover:border-slate-300 dark:border-white/[0.08] dark:bg-white/[0.02] dark:group-hover:border-white/20">
                <ArrowLeft size={14} />
              </span>
              <span className="font-mono text-sm font-bold tracking-tight text-slate-900 dark:text-white">StockIQ</span>
            </Link>

            {/* Desktop Navigation & Auth */}
            <div className="hidden items-center gap-2 sm:flex">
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

              <HeaderAuthControls />

              <button
                onClick={toggleTheme}
                className="grid h-8 w-8 place-items-center rounded-lg border border-slate-200 text-slate-500 transition-colors hover:bg-slate-50 dark:border-white/10 dark:text-slate-400 dark:hover:bg-white/[0.04]"
                aria-label="Toggle theme"
              >
                {theme === "dark" ? <Moon size={14} /> : <Sun size={14} />}
              </button>
            </div>

            {/* Mobile Hamburger Toggle Button */}
            <div className="flex items-center gap-2 sm:hidden">
              <button
                onClick={toggleTheme}
                className="grid h-8 w-8 place-items-center rounded-lg border border-slate-200 text-slate-500 dark:border-white/10 dark:text-slate-400"
                aria-label="Toggle theme"
              >
                {theme === "dark" ? <Moon size={14} /> : <Sun size={14} />}
              </button>

              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="grid h-9 w-9 place-items-center rounded-lg border border-slate-200 text-slate-700 dark:border-white/10 dark:text-slate-200"
                aria-label="Toggle mobile menu"
              >
                {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
              </button>
            </div>
          </div>

          {/* Mobile Overlay Menu */}
          {mobileMenuOpen && (
            <div className="border-b border-slate-200 bg-white p-4 shadow-xl dark:border-white/10 dark:bg-slate-950 sm:hidden animate-in slide-in-from-top-2 duration-200">
              <nav className="flex flex-col gap-2">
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
                      onClick={() => setMobileMenuOpen(false)}
                      className={cn(
                        "flex items-center gap-2.5 rounded-xl px-4 py-2.5 text-sm font-semibold transition-all",
                        active
                          ? "bg-blue-600 text-white shadow-md shadow-blue-500/20"
                          : "text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-white/[0.06]"
                      )}
                    >
                      <Icon size={16} />
                      {item.label}
                    </Link>
                  );
                })}

                <div className="my-2 h-px bg-slate-200 dark:bg-white/10" />

                <HeaderAuthControls mobile onClose={() => setMobileMenuOpen(false)} />
              </nav>
            </div>
          )}
        </header>
      )}

      {/* ── Main content ───────────────────────────────── */}
      <main>{children}</main>
    </div>
  );
}

function HeaderAuthControls({ mobile, onClose }: { mobile?: boolean; onClose?: () => void }) {
  const { user, isAuthenticated, logout, openAuthModal } = useAuth();

  if (isAuthenticated && user) {
    return (
      <div className={cn("flex items-center gap-2", mobile && "flex-col items-stretch pt-1")}>
        <span className="text-xs font-semibold text-slate-700 dark:text-slate-300 px-1">
          {user.full_name || user.email.split("@")[0]}
        </span>
        <button
          onClick={() => {
            logout();
            onClose?.();
          }}
          className={cn(
            "flex items-center justify-center gap-1.5 rounded-lg border border-slate-200 bg-white/50 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100 dark:border-white/10 dark:bg-white/[0.03] dark:text-slate-300 dark:hover:bg-white/[0.08] transition-all",
            mobile && "w-full py-2 text-sm"
          )}
        >
          <LogOut size={14} />
          <span>Logout</span>
        </button>
      </div>
    );
  }

  return (
    <button
      onClick={() => {
        openAuthModal("login");
        onClose?.();
      }}
      className={cn(
        "flex items-center justify-center gap-1.5 rounded-lg bg-blue-600 px-3.5 py-1.5 text-xs font-semibold text-white shadow-sm shadow-blue-600/30 hover:bg-blue-500 transition-all",
        mobile && "w-full py-2.5 text-sm"
      )}
    >
      <LogIn size={14} />
      <span>Sign In</span>
    </button>
  );
}

