import type { StockAnalysis } from "@/shared/types/analysis";

const base: StockAnalysis = {
  company_overview: {
    ticker: "AAPL",
    name: "Apple Inc.",
    exchange: "NASDAQ",
    sector: "Technology",
    industry: "Consumer Electronics",
    country: "USA",
    currency: "USD",
    description:
      "Apple designs, manufactures, and markets smartphones, personal computers, tablets, wearables, and services. The company combines premium hardware, integrated software, and a high-retention ecosystem with growing services revenue."
  },
  market_value: {
    current_price: 189.5,
    market_cap: 2980000000000,
    enterprise_value: 3010000000000,
    "52_week_high": 199.62,
    "52_week_low": 143.9,
    average_volume: 55000000,
    beta: 1.28
  },
  fundamental_analysis: {
    pe_ratio: 31.2,
    forward_pe: 28.4,
    peg_ratio: 2.1,
    revenue_ttm: 394000000000,
    revenue_growth_yoy: 0.048,
    gross_margin: 0.441,
    net_margin: 0.254,
    roe: 1.471,
    debt_to_equity: 1.76,
    current_ratio: 1.07,
    interpretation:
      "Fundamentally strong with premium valuation. Margins remain durable and return on equity is exceptional, but growth must keep compounding to justify the current multiple."
  },
  technical_analysis: {
    rsi_14: 62.4,
    macd: 1.23,
    macd_signal: 0.89,
    macd_histogram: 0.34,
    sma_20: 185.3,
    sma_50: 178.6,
    sma_200: 172.1,
    trend: "bullish",
    interpretation:
      "Price is above the 20, 50, and 200 day moving averages. Momentum is positive but not yet overbought, with MACD confirming a bullish short-term setup."
  },
  sentiment_analysis: {
    overall_sentiment: "positive",
    sentiment_score: 0.72,
    news_count_analyzed: 47,
    top_topics: ["earnings beat", "AI integration", "iPhone sales"],
    interpretation:
      "Market sentiment is broadly positive. Coverage is centered on product demand, services resilience, and AI-enabled device refresh expectations."
  },
  manipulation_detection: {
    risk_score: 0.23,
    risk_level: "low",
    flags: [],
    volume_anomaly: false,
    price_spike_detected: false,
    unusual_options_activity: false,
    insider_pattern_score: 0.11,
    explanation:
      "No significant manipulation signals detected. Volume, price action, options activity, and insider pattern indicators are within normal ranges."
  },
  metadata: {
    data_sources: ["Yahoo Finance", "News API"],
    analysis_timestamp: "2025-06-28T14:32:00Z",
    timeframe: "Last 12 months",
    keywords_extracted: ["earnings", "revenue", "growth", "AI"],
    confidence_score: 0.91
  }
};

const profiles: Record<string, Partial<StockAnalysis>> = {
  TSLA: {
    company_overview: {
      ...base.company_overview,
      ticker: "TSLA",
      name: "Tesla, Inc.",
      industry: "Auto Manufacturers",
      description:
        "Tesla designs electric vehicles, energy generation systems, storage products, and autonomy software. The equity is highly sensitive to delivery growth, margin trajectory, and AI-driven optionality."
    },
    market_value: {
      current_price: 243.18,
      market_cap: 775000000000,
      enterprise_value: 758000000000,
      "52_week_high": 299.29,
      "52_week_low": 138.8,
      average_volume: 88000000,
      beta: 2.21
    },
    fundamental_analysis: {
      ...base.fundamental_analysis,
      pe_ratio: 63.7,
      forward_pe: 54.2,
      peg_ratio: 3.3,
      revenue_growth_yoy: 0.021,
      gross_margin: 0.184,
      net_margin: 0.082,
      roe: 0.197,
      debt_to_equity: 0.14,
      interpretation:
        "Valuation remains demanding relative to near-term margin pressure. Balance sheet leverage is low, but the market is pricing long-duration growth and autonomy upside."
    },
    technical_analysis: {
      ...base.technical_analysis,
      rsi_14: 48.5,
      macd: -0.18,
      macd_signal: 0.07,
      macd_histogram: -0.25,
      sma_20: 245.2,
      sma_50: 236.7,
      sma_200: 219.4,
      trend: "neutral",
      interpretation:
        "Momentum is mixed. Price is near the 20 day average and above longer-term averages, while MACD has softened into a neutral setup."
    },
    sentiment_analysis: {
      overall_sentiment: "neutral",
      sentiment_score: 0.51,
      news_count_analyzed: 63,
      top_topics: ["deliveries", "robotaxi", "margins"],
      interpretation:
        "Sentiment is divided between autonomy optimism and concern over vehicle margins. News volume is elevated and can move price quickly."
    },
    manipulation_detection: {
      risk_score: 0.49,
      risk_level: "medium",
      flags: ["Elevated options activity"],
      volume_anomaly: false,
      price_spike_detected: false,
      unusual_options_activity: true,
      insider_pattern_score: 0.22,
      explanation:
        "Risk is moderate due to unusual options activity and elevated retail attention, though spot price and volume patterns are not currently extreme."
    }
  },
  NVDA: {
    company_overview: {
      ...base.company_overview,
      ticker: "NVDA",
      name: "NVIDIA Corporation",
      industry: "Semiconductors",
      description:
        "NVIDIA provides accelerated computing platforms, GPUs, networking, and software for data centers, gaming, visualization, and edge AI workloads."
    },
    market_value: {
      current_price: 126.4,
      market_cap: 3110000000000,
      enterprise_value: 3090000000000,
      "52_week_high": 140.76,
      "52_week_low": 66.25,
      average_volume: 392000000,
      beta: 1.72
    },
    fundamental_analysis: {
      ...base.fundamental_analysis,
      pe_ratio: 49.8,
      forward_pe: 36.5,
      peg_ratio: 1.4,
      revenue_growth_yoy: 1.22,
      gross_margin: 0.759,
      net_margin: 0.533,
      roe: 0.914,
      debt_to_equity: 0.23,
      interpretation:
        "Fundamentals are exceptional, led by data center demand and unusually high margins. Valuation is premium, but growth support remains stronger than most mega-cap peers."
    },
    technical_analysis: {
      ...base.technical_analysis,
      rsi_14: 74.1,
      macd: 2.84,
      macd_signal: 2.12,
      macd_histogram: 0.72,
      sma_20: 121.8,
      sma_50: 113.5,
      sma_200: 94.6,
      trend: "bullish",
      interpretation:
        "Trend is strongly bullish, though RSI is in overbought territory. Pullback risk is higher, but long-term moving averages remain constructive."
    },
    sentiment_analysis: {
      overall_sentiment: "positive",
      sentiment_score: 0.84,
      news_count_analyzed: 82,
      top_topics: ["AI chips", "data center", "supply constraints"],
      interpretation:
        "Sentiment is highly positive and centered on AI infrastructure demand. The key watch item is whether expectations are becoming too crowded."
    },
    manipulation_detection: {
      risk_score: 0.36,
      risk_level: "medium",
      flags: ["Crowded momentum"],
      volume_anomaly: true,
      price_spike_detected: false,
      unusual_options_activity: false,
      insider_pattern_score: 0.16,
      explanation:
        "Manipulation risk is not high, but crowded momentum and elevated volume suggest greater sensitivity to reversal events."
    }
  }
};

export function getSampleAnalysis(ticker = "AAPL"): StockAnalysis {
  const key = ticker.trim().toUpperCase();
  const profile = profiles[key];
  const merged = profile ? { ...base, ...profile } : base;
  return {
    ...merged,
    company_overview: {
      ...merged.company_overview,
      ticker: key || "AAPL"
    },
    metadata: {
      ...merged.metadata,
      analysis_timestamp: new Date().toISOString()
    }
  };
}
