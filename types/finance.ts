export type TimeRange = "1D" | "1W" | "1M" | "1Y";

export type TrendPoint = {
  label: string;
  value: number;
};

export type Stock = {
  symbol: string;
  name: string;
  sector: string;
  price: number;
  open: number;
  close: number;
  high: number;
  low: number;
  volume: number;
  marketCap: string;
  change: number;
  changePercent: number;
  history: Record<TimeRange, TrendPoint[]>;
};

export type SectorPerformance = {
  sector: string;
  changePercent: number;
};

export type NewsCategory = "stocks" | "crypto" | "economy" | "global markets";

export type ImpactLabel = "Positive" | "Negative" | "Neutral";

export type NewsItem = {
  id: string;
  title: string;
  summary: string;
  source: string;
  category: NewsCategory;
  publishedAt: string;
  relatedSymbols: string[];
};

export type CurrencyPair = {
  pair: string;
  from: string;
  to: string;
  rate: number;
  history: TrendPoint[];
};

export type CryptoAsset = {
  symbol: string;
  name: string;
  price: number;
  changePercent: number;
  marketCap: string;
  history: TrendPoint[];
};

export type AlertRule = {
  id: string;
  symbol: string;
  targetPrice?: number;
  type: "price" | "news";
  status: "active" | "triggered";
};

export type UserPreferences = {
  favoriteStocks: string[];
  favoriteCurrencies: string[];
  favoriteSectors: string[];
  theme: "light" | "dark";
};

export type UserProfile = {
  name: string;
  email: string;
  role: "user" | "admin";
  preferences: UserPreferences;
  watchlist: string[];
};

export type SearchResult = {
  kind: "stock" | "currency" | "crypto";
  label: string;
  value: string;
  description: string;
};

export type Recommendation = {
  symbol: string;
  reason: string;
};

export type DashboardData = {
  marketStatus: string;
  topStock: Stock;
  trendingNews: NewsItem;
  watchlist: Stock[];
  sectorPerformance: SectorPerformance[];
  recommendations: Recommendation[];
};
