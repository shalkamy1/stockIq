import type * as React from "react";
import type { Metadata } from "next";
import "./globals.css";
import { AppShell } from "@/shared/components/app-shell";
import { ThemeProvider } from "@/shared/components/theme-provider";
import { AuthProvider } from "@/shared/context/AuthContext";
import { AuthModal } from "@/shared/components/AuthModal";

export const metadata: Metadata = {
  title: "StockIQ — AI-Powered Stock Intelligence",
  description: "StockIQ: Professional dashboard for AI-powered equity analysis, sentiment, and manipulation-risk detection."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500&family=Inter:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <ThemeProvider>
          <AuthProvider>
            <AppShell>{children}</AppShell>
            <AuthModal />
          </AuthProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
