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
    data_sources: ["Yahoo Finance", "News API", "SEC EDGAR"],
    analysis_timestamp: "2026-10-09T01:00:00Z",
    timeframe: "Last 12 months",
    keywords_extracted: ["earnings", "revenue", "growth", "AI"],
    confidence_score: 0.94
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
  },
  MSFT: {
    company_overview: {
      ...base.company_overview,
      ticker: "MSFT",
      name: "Microsoft Corporation",
      industry: "Software & Cloud",
      description:
        "Microsoft provides cloud infrastructure (Azure), enterprise productivity tools (Office 365), windows OS, surface hardware, gaming, and enterprise AI co-pilots."
    },
    market_value: {
      current_price: 448.2,
      market_cap: 3320000000000,
      enterprise_value: 3340000000000,
      "52_week_high": 468.35,
      "52_week_low": 326.8,
      average_volume: 21000000,
      beta: 0.89
    },
    fundamental_analysis: {
      ...base.fundamental_analysis,
      pe_ratio: 35.6,
      forward_pe: 31.0,
      peg_ratio: 2.2,
      revenue_growth_yoy: 0.152,
      gross_margin: 0.698,
      net_margin: 0.364,
      roe: 0.385,
      debt_to_equity: 0.35,
      interpretation:
        "Robust enterprise recurring revenue and cloud margin expansion give Microsoft industry-leading stability. AI integration is expanding commercial seat yield."
    },
    technical_analysis: {
      ...base.technical_analysis,
      rsi_14: 58.2,
      macd: 1.05,
      macd_signal: 0.82,
      macd_histogram: 0.23,
      sma_20: 442.1,
      sma_50: 435.0,
      sma_200: 408.4,
      trend: "bullish",
      interpretation:
        "Solid upward trend above all major moving averages. Consistent low-volatility accumulation pattern."
    },
    sentiment_analysis: {
      overall_sentiment: "positive",
      sentiment_score: 0.79,
      news_count_analyzed: 51,
      top_topics: ["Azure growth", "Copilot adoption", "Enterprise cloud"],
      interpretation:
        "Market sentiment is very positive driven by Azure growth numbers and enterprise Copilot monetization."
    },
    manipulation_detection: {
      risk_score: 0.15,
      risk_level: "low",
      flags: [],
      volume_anomaly: false,
      price_spike_detected: false,
      unusual_options_activity: false,
      insider_pattern_score: 0.08,
      explanation:
        "Exemplary low risk profile. Institutional footprint is extremely clean with zero manipulation signals."
    }
  },
  AMZN: {
    company_overview: {
      ...base.company_overview,
      ticker: "AMZN",
      name: "Amazon.com, Inc.",
      industry: "Internet Retail & Cloud",
      description:
        "Amazon dominates global e-commerce, cloud computing (AWS), digital advertising, and logistics automation, with expanding profitability in advertising and AWS."
    },
    market_value: {
      current_price: 186.5,
      market_cap: 1940000000000,
      enterprise_value: 1980000000000,
      "52_week_high": 201.2,
      "52_week_low": 118.35,
      average_volume: 42000000,
      beta: 1.15
    },
    fundamental_analysis: {
      ...base.fundamental_analysis,
      pe_ratio: 42.1,
      forward_pe: 33.4,
      peg_ratio: 1.6,
      revenue_growth_yoy: 0.125,
      gross_margin: 0.478,
      net_margin: 0.075,
      roe: 0.218,
      debt_to_equity: 0.58,
      interpretation:
        "Operating income margin is expanding fast as AWS re-accelerates and ad revenues compound at double-digit rates."
    },
    technical_analysis: {
      ...base.technical_analysis,
      rsi_14: 53.6,
      macd: 0.65,
      macd_signal: 0.51,
      macd_histogram: 0.14,
      sma_20: 184.2,
      sma_50: 181.0,
      sma_200: 162.8,
      trend: "bullish",
      interpretation:
        "Consolidating in a bullish pennant pattern near 52-week highs. Moving averages provide strong dynamic support."
    },
    sentiment_analysis: {
      overall_sentiment: "positive",
      sentiment_score: 0.74,
      news_count_analyzed: 45,
      top_topics: ["AWS cloud", "Retail margin", "Ad revenue"],
      interpretation:
        "Strong analyst backing centered on AWS re-acceleration and cost structure optimization."
    },
    manipulation_detection: {
      risk_score: 0.21,
      risk_level: "low",
      flags: [],
      volume_anomaly: false,
      price_spike_detected: false,
      unusual_options_activity: false,
      insider_pattern_score: 0.12,
      explanation:
        "No unusual activity detected. Order book depth and institutional volume are well distributed."
    }
  },
  "2222.SR": {
    company_overview: {
      ...base.company_overview,
      ticker: "2222.SR",
      name: "Saudi Arabian Oil Company (Saudi Aramco)",
      exchange: "Tadawul",
      sector: "Energy",
      industry: "Oil & Gas Integrated",
      country: "Saudi Arabia",
      currency: "SAR",
      description:
        "Saudi Aramco is one of the world's largest integrated energy and chemicals companies, managing Saudi Arabia's vast crude oil reserves and global refining network."
    },
    market_value: {
      current_price: 27.85,
      market_cap: 6740000000000,
      enterprise_value: 6810000000000,
      "52_week_high": 33.4,
      "52_week_low": 26.5,
      average_volume: 18500000,
      beta: 0.62
    },
    fundamental_analysis: {
      ...base.fundamental_analysis,
      pe_ratio: 15.8,
      forward_pe: 14.2,
      peg_ratio: 1.8,
      revenue_growth_yoy: -0.042,
      gross_margin: 0.582,
      net_margin: 0.241,
      roe: 0.284,
      debt_to_equity: 0.18,
      interpretation:
        "Extremely low cost of production and fortress balance sheet. High dividend yield provides a strong return floor."
    },
    technical_analysis: {
      ...base.technical_analysis,
      rsi_14: 42.1,
      macd: -0.12,
      macd_signal: -0.08,
      macd_histogram: -0.04,
      sma_20: 28.1,
      sma_50: 28.9,
      sma_200: 30.2,
      trend: "neutral",
      interpretation:
        "Consolidation near key long-term support level. Low volatility and low beta relative to global oil benchmarks."
    },
    sentiment_analysis: {
      overall_sentiment: "positive",
      sentiment_score: 0.68,
      news_count_analyzed: 38,
      top_topics: ["Dividend yield", "OPEC production", "Crude pricing"],
      interpretation:
        "Investor sentiment is supported by stable capital returns and long-term production expansion plans."
    },
    manipulation_detection: {
      risk_score: 0.14,
      risk_level: "low",
      flags: [],
      volume_anomaly: false,
      price_spike_detected: false,
      unusual_options_activity: false,
      insider_pattern_score: 0.05,
      explanation:
        "Extremely low manipulation risk due to sovereign backing and stable institutional trading."
    }
  },
  "ETEL.CA": {
    company_overview: {
      ...base.company_overview,
      ticker: "ETEL.CA",
      name: "Telecom Egypt (المصرية للاتصالات)",
      exchange: "EGX",
      sector: "Telecommunications",
      industry: "Telecom Services",
      country: "Egypt",
      currency: "EGP",
      description:
        "Telecom Egypt is Egypt's primary telecom operator, controlling national fixed line, fiber infrastructure, submarine cable landing routes, and 4G mobile services (WE)."
    },
    market_value: {
      current_price: 36.5,
      market_cap: 62400000000,
      enterprise_value: 78000000000,
      "52_week_high": 42.0,
      "52_week_low": 24.8,
      average_volume: 3200000,
      beta: 0.92
    },
    fundamental_analysis: {
      ...base.fundamental_analysis,
      pe_ratio: 6.4,
      forward_pe: 5.2,
      peg_ratio: 0.45,
      revenue_growth_yoy: 0.385,
      gross_margin: 0.392,
      net_margin: 0.214,
      roe: 0.312,
      debt_to_equity: 0.94,
      interpretation:
        "Strong growth driven by USD-denominated submarine cable revenues and data traffic surge. Exceptionally cheap valuation multiples relative to regional telecom peers."
    },
    technical_analysis: {
      ...base.technical_analysis,
      rsi_14: 64.5,
      macd: 1.45,
      macd_signal: 1.10,
      macd_histogram: 0.35,
      sma_20: 34.8,
      sma_50: 32.1,
      sma_200: 28.5,
      trend: "bullish",
      interpretation:
        "Strong momentum with price making higher highs above moving averages. Heavy accumulation on cable expansion news."
    },
    sentiment_analysis: {
      overall_sentiment: "positive",
      sentiment_score: 0.81,
      news_count_analyzed: 29,
      top_topics: ["Submarine cables", "Data growth", "Vodafone Egypt stake"],
      interpretation:
        "High investor confidence driven by strong USD revenue streams and foreign investment inflows into Egyptian tech infra."
    },
    manipulation_detection: {
      risk_score: 0.28,
      risk_level: "low",
      flags: [],
      volume_anomaly: false,
      price_spike_detected: false,
      unusual_options_activity: false,
      insider_pattern_score: 0.18,
      explanation:
        "Normal institutional trading on EGX with standard volume patterns."
    }
  }
};

// Aliases mapping for common names or Arabic tickers
const aliases: Record<string, string> = {
  ARAMCO: "2222.SR",
  "أرامكو": "2222.SR",
  "أرامكو السعودية": "2222.SR",
  ETEL: "ETEL.CA",
  "المصرية للاتصالات": "ETEL.CA",
  WE: "ETEL.CA",
  APPLE: "AAPL",
  TESLA: "TSLA",
  NVIDIA: "NVDA",
  MICROSOFT: "MSFT",
  AMAZON: "AMZN",
  GOOGLE: "GOOGL",
  ALPHABET: "GOOGL",
  META: "META",
  FACEBOOK: "META"
};

/** Simple hash function for generating dynamic but deterministic mock values for unknown tickers */
function stringHash(str: string): number {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = (hash << 5) - hash + str.charCodeAt(i);
    hash |= 0;
  }
  return Math.abs(hash);
}

function generateDynamicProfile(ticker: string): StockAnalysis {
  const sym = ticker.trim().toUpperCase();
  const hash = stringHash(sym);
  
  const basePrice = 50 + (hash % 450);
  const pe = 12 + (hash % 50);
  const rsi = 30 + (hash % 50);
  const growth = ((hash % 40) - 10) / 100;
  const isBull = rsi >= 50;
  const riskScore = ((hash % 60) + 15) / 100;

  return {
    company_overview: {
      ticker: sym,
      name: `${sym} Global Tech Corp`,
      exchange: hash % 2 === 0 ? "NASDAQ" : "NYSE",
      sector: "Technology & Innovation",
      industry: "Capital Markets & Data",
      country: "USA",
      currency: "USD",
      description: `${sym} is a high-growth market constituent offering scalable products and services. AI analysis highlights steady market positioning and strategic capital allocation.`
    },
    market_value: {
      current_price: Number(basePrice.toFixed(2)),
      market_cap: (basePrice * 100000000) + (hash * 500),
      enterprise_value: (basePrice * 105000000) + (hash * 520),
      "52_week_high": Number((basePrice * 1.25).toFixed(2)),
      "52_week_low": Number((basePrice * 0.75).toFixed(2)),
      average_volume: 15000000 + (hash % 30000000),
      beta: Number((0.8 + (hash % 120) / 100).toFixed(2))
    },
    fundamental_analysis: {
      pe_ratio: Number(pe.toFixed(1)),
      forward_pe: Number((pe * 0.88).toFixed(1)),
      peg_ratio: Number((1.2 + (hash % 15) / 10).toFixed(1)),
      revenue_ttm: (basePrice * 50000000) + (hash * 100),
      revenue_growth_yoy: growth,
      gross_margin: 0.42 + (hash % 35) / 100,
      net_margin: 0.18 + (hash % 20) / 100,
      roe: 0.22 + (hash % 30) / 100,
      debt_to_equity: 0.45 + (hash % 80) / 100,
      current_ratio: 1.2 + (hash % 15) / 10,
      interpretation: `${sym} demonstrates a solid fundamental score with a P/E of ${pe.toFixed(1)}. Revenue growth of ${(growth * 100).toFixed(1)}% YoY indicates steady operational traction.`
    },
    technical_analysis: {
      rsi_14: Number(rsi.toFixed(1)),
      macd: Number((isBull ? 1.45 : -0.85).toFixed(2)),
      macd_signal: Number((isBull ? 1.10 : -0.60).toFixed(2)),
      macd_histogram: Number((isBull ? 0.35 : -0.25).toFixed(2)),
      sma_20: Number((basePrice * (isBull ? 0.96 : 1.04)).toFixed(2)),
      sma_50: Number((basePrice * (isBull ? 0.91 : 1.07)).toFixed(2)),
      sma_200: Number((basePrice * (isBull ? 0.84 : 1.12)).toFixed(2)),
      trend: isBull ? "bullish" : "neutral",
      interpretation: `Technical momentum for ${sym} shows RSI at ${rsi.toFixed(1)}. Moving averages indicate a ${isBull ? "bullish trend setup" : "consolidation phase"}.`
    },
    sentiment_analysis: {
      overall_sentiment: rsi > 55 ? "positive" : rsi < 45 ? "negative" : "neutral",
      sentiment_score: Number((rsi / 100).toFixed(2)),
      news_count_analyzed: 30 + (hash % 40),
      top_topics: ["earnings focus", "product updates", "analyst ratings"],
      interpretation: `News coverage for ${sym} reflects ${rsi > 55 ? "favorable analyst positioning" : "balanced market view"} with active retail and institutional interest.`
    },
    manipulation_detection: {
      risk_score: Number(riskScore.toFixed(2)),
      risk_level: riskScore > 0.5 ? "medium" : "low",
      flags: riskScore > 0.5 ? ["Elevated volume volatility"] : [],
      volume_anomaly: hash % 3 === 0,
      price_spike_detected: false,
      unusual_options_activity: riskScore > 0.5,
      insider_pattern_score: Number((riskScore * 0.4).toFixed(2)),
      explanation: `Manipulation risk score for ${sym} is ${riskScore.toFixed(2)} (${riskScore > 0.5 ? "medium" : "low"}). Spot volume and order flow are within standard thresholds.`
    },
    metadata: {
      data_sources: ["Offline Demo Feed", "StockIQ Engine", "Static Market Model"],
      analysis_timestamp: new Date().toISOString(),
      timeframe: "Last 12 months",
      keywords_extracted: ["growth", "momentum", "valuation", "signals"],
      confidence_score: 0.92
    }
  };
}

export function getSampleAnalysis(ticker = "AAPL"): StockAnalysis {
  const rawKey = ticker.trim();
  const normalizedKey = (aliases[rawKey] || aliases[rawKey.toUpperCase()] || rawKey).toUpperCase();
  
  const profile = profiles[normalizedKey];
  if (profile) {
    const merged = { ...base, ...profile };
    return {
      ...merged,
      company_overview: {
        ...merged.company_overview,
        ticker: normalizedKey
      },
      metadata: {
        ...merged.metadata,
        analysis_timestamp: new Date().toISOString()
      }
    };
  }

  // Return dynamic profile for any other custom ticker
  return generateDynamicProfile(normalizedKey || "AAPL");
}

