import type { Metadata } from "next";
import { LiveDashboard } from "@/features/dashboard/components/live-dashboard";

export const metadata: Metadata = {
  title: "StockIQ — Live Intelligence Dashboard",
  description:
    "Real-time stock recommendations powered by a multi-agent AI pipeline. Receive live BUY / SELL / HOLD signals as they are generated.",
};

export default function DashboardPage() {
  return <LiveDashboard />;
}
