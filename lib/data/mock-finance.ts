import {
  AlertRule,
  CryptoAsset,
  CurrencyPair,
  NewsItem,
  SectorPerformance,
  Stock,
  TimeRange,
  TrendPoint,
  UserProfile
} from "@/types/finance";

const buildTrend = (values: number[]): TrendPoint[] =>
  values.map((value, index) => ({
    label: `P${index + 1}`,
    value
  }));

const withHistory = (
  oneDay: number[],
  oneWeek: number[],
  oneMonth: number[],
  oneYear: number[]
): Record<TimeRange, TrendPoint[]> => ({
  "1D": buildTrend(oneDay),
  "1W": buildTrend(oneWeek),
  "1M": buildTrend(oneMonth),
  "1Y": buildTrend(oneYear)
});

export const mockStocks: Stock[] = [
  {
    symbol: "AAPL",
    name: "Apple",
    sector: "Technology",
    price: 212.44,
    open: 208.18,
    close: 210.06,
    high: 213.8,
    low: 207.92,
    volume: 75233102,
    marketCap: "3.2T",
    change: 2.38,
    changePercent: 1.13,
    history: withHistory(
      [206, 208, 207, 210, 212],
      [197, 200, 203, 204, 206, 208, 212],
      [182, 186, 188, 192, 196, 201, 205, 212],
      [157, 163, 168, 172, 181, 189, 197, 212]
    )
  },
  {
    symbol: "MSFT",
    name: "Microsoft",
    sector: "Technology",
    price: 431.56,
    open: 425.22,
    close: 429.14,
    high: 433.27,
    low: 423.8,
    volume: 33128010,
    marketCap: "3.1T",
    change: 2.42,
    changePercent: 0.56,
    history: withHistory(
      [420, 424, 426, 429, 431],
      [406, 411, 415, 418, 422, 428, 431],
      [389, 394, 401, 405, 410, 418, 425, 431],
      [330, 339, 352, 369, 390, 401, 420, 431]
    )
  },
  {
    symbol: "NVDA",
    name: "NVIDIA",
    sector: "Technology",
    price: 958.32,
    open: 941.48,
    close: 949.1,
    high: 962.2,
    low: 938.4,
    volume: 49820012,
    marketCap: "2.3T",
    change: 9.22,
    changePercent: 0.97,
    history: withHistory(
      [929, 934, 940, 948, 958],
      [883, 892, 905, 916, 930, 943, 958],
      [811, 832, 851, 873, 896, 917, 938, 958],
      [473, 525, 602, 694, 761, 842, 910, 958]
    )
  },
  {
    symbol: "TCS",
    name: "Tata Consultancy Services",
    sector: "IT Services",
    price: 3920.4,
    open: 3885.1,
    close: 3901.9,
    high: 3936.7,
    low: 3874.4,
    volume: 2839102,
    marketCap: "14.2T INR",
    change: 18.5,
    changePercent: 0.47,
    history: withHistory(
      [3862, 3871, 3890, 3908, 3920],
      [3795, 3811, 3832, 3866, 3884, 3902, 3920],
      [3610, 3655, 3708, 3740, 3805, 3859, 3898, 3920],
      [3298, 3340, 3420, 3512, 3639, 3744, 3840, 3920]
    )
  },
  {
    symbol: "RELIANCE",
    name: "Reliance Industries",
    sector: "Energy",
    price: 2984.2,
    open: 2950.5,
    close: 2968.3,
    high: 2994.2,
    low: 2944.6,
    volume: 5022189,
    marketCap: "20.1T INR",
    change: 15.9,
    changePercent: 0.54,
    history: withHistory(
      [2938, 2952, 2961, 2970, 2984],
      [2860, 2885, 2904, 2922, 2941, 2960, 2984],
      [2740, 2761, 2794, 2840, 2885, 2922, 2951, 2984],
      [2431, 2498, 2593, 2685, 2780, 2862, 2934, 2984]
    )
  }
];

export const mockSectorPerformance: SectorPerformance[] = [
  { sector: "Technology", changePercent: 1.82 },
  { sector: "IT Services", changePercent: 0.91 },
  { sector: "Energy", changePercent: 0.44 },
  { sector: "Banking", changePercent: -0.25 },
  { sector: "Healthcare", changePercent: 0.38 }
];

export const mockNews: NewsItem[] = [
  {
    id: "n1",
    title: "Tech earnings lift major indices as AI spending accelerates",
    summary:
      "Mega-cap technology companies posted strong enterprise demand, helping broader markets edge higher.",
    source: "Market Wire",
    category: "stocks",
    publishedAt: "2h ago",
    relatedSymbols: ["AAPL", "MSFT", "NVDA"]
  },
  {
    id: "n2",
    title: "Bitcoin steadies after sharp weekend rally",
    summary:
      "Digital assets consolidated gains while traders watched ETF inflows and macro commentary.",
    source: "Crypto Daily",
    category: "crypto",
    publishedAt: "4h ago",
    relatedSymbols: ["BTC", "ETH"]
  },
  {
    id: "n3",
    title: "Central bank comments keep currency traders cautious",
    summary:
      "Forex markets moved in a tight range after policymakers signaled patience on rate changes.",
    source: "Global FX",
    category: "economy",
    publishedAt: "5h ago",
    relatedSymbols: ["USDINR", "EURUSD"]
  },
  {
    id: "n4",
    title: "Oil slips as global supply outlook improves",
    summary:
      "Energy shares were mixed after commodity prices eased on expectations of higher production.",
    source: "World Markets",
    category: "global markets",
    publishedAt: "7h ago",
    relatedSymbols: ["RELIANCE"]
  }
];

export const mockCurrencyPairs: CurrencyPair[] = [
  {
    pair: "USD/INR",
    from: "USD",
    to: "INR",
    rate: 83.41,
    history: buildTrend([82.6, 82.8, 83.1, 83.2, 83.41])
  },
  {
    pair: "EUR/USD",
    from: "EUR",
    to: "USD",
    rate: 1.08,
    history: buildTrend([1.05, 1.06, 1.07, 1.075, 1.08])
  },
  {
    pair: "GBP/INR",
    from: "GBP",
    to: "INR",
    rate: 104.21,
    history: buildTrend([102.4, 103.2, 103.6, 104.0, 104.21])
  }
];

export const mockCrypto: CryptoAsset[] = [
  {
    symbol: "BTC",
    name: "Bitcoin",
    price: 63240,
    changePercent: 2.34,
    marketCap: "1.24T",
    history: buildTrend([58100, 59200, 60120, 61880, 63240])
  },
  {
    symbol: "ETH",
    name: "Ethereum",
    price: 3112,
    changePercent: 1.81,
    marketCap: "374B",
    history: buildTrend([2810, 2865, 2940, 3028, 3112])
  },
  {
    symbol: "SOL",
    name: "Solana",
    price: 144.9,
    changePercent: -0.64,
    marketCap: "64B",
    history: buildTrend([132, 136, 140, 147, 144.9])
  }
];

export const mockUser: UserProfile = {
  name: "Simran Kaur",
  email: "simran@example.com",
  role: "admin",
  preferences: {
    favoriteStocks: ["AAPL", "TCS", "NVDA"],
    favoriteCurrencies: ["USD/INR", "EUR/USD"],
    favoriteSectors: ["Technology", "IT Services"],
    theme: "dark"
  },
  watchlist: ["AAPL", "TCS", "RELIANCE", "BTC"]
};

export const mockAlerts: AlertRule[] = [
  {
    id: "a1",
    symbol: "AAPL",
    targetPrice: 220,
    type: "price",
    status: "active"
  },
  {
    id: "a2",
    symbol: "TCS",
    targetPrice: 4000,
    type: "price",
    status: "active"
  },
  {
    id: "a3",
    symbol: "NVDA",
    type: "news",
    status: "triggered"
  }
];
