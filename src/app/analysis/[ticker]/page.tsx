import { AnalysisPageClient } from "@/features/analysis/components/analysis-page-client";

export default function AnalysisPage({ params }: { params: { ticker: string } }) {
  return <AnalysisPageClient ticker={params.ticker} />;
}
