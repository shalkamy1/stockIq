export type CompanyOverview = {
  ticker: string;
  name: string;
  exchange: string;
  sector: string;
  industry: string;
  country: string;
  currency: string;
  description: string;
};

export type MarketValue = {
  current_price: number;
  market_cap: number;
  enterprise_value: number;
  "52_week_high": number;
  "52_week_low": number;
  average_volume: number;
  beta: number;
};

export type FundamentalAnalysis = {
  pe_ratio: number;
  forward_pe: number;
  peg_ratio: number;
  revenue_ttm: number;
  revenue_growth_yoy: number;
  gross_margin: number;
  net_margin: number;
  roe: number;
  debt_to_equity: number;
  current_ratio: number;
  interpretation: string;
};

export type TechnicalAnalysis = {
  rsi_14: number;
  macd: number;
  macd_signal: number;
  macd_histogram: number;
  sma_20: number;
  sma_50: number;
  sma_200: number;
  trend: "bullish" | "bearish" | "neutral" | string;
  interpretation: string;
};

export type SentimentAnalysis = {
  overall_sentiment: "positive" | "neutral" | "negative" | string;
  sentiment_score: number;
  news_count_analyzed: number;
  top_topics: string[];
  interpretation: string;
};

export type ManipulationDetection = {
  risk_score: number;
  risk_level: "low" | "medium" | "high" | "critical" | string;
  flags: string[];
  volume_anomaly: boolean;
  price_spike_detected: boolean;
  unusual_options_activity: boolean;
  insider_pattern_score: number;
  explanation: string;
};

export type AnalysisMetadata = {
  data_sources: string[];
  analysis_timestamp: string;
  timeframe: string;
  keywords_extracted: string[];
  confidence_score: number;
};

export type StockAnalysis = {
  company_overview: CompanyOverview;
  market_value: MarketValue;
  fundamental_analysis: FundamentalAnalysis;
  technical_analysis: TechnicalAnalysis;
  sentiment_analysis: SentimentAnalysis;
  manipulation_detection: ManipulationDetection;
  metadata: AnalysisMetadata;
};

export type AnalyzeRequest = {
  ticker: string;
  text?: string;
};
