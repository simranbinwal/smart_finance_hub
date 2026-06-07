import {
  AlertRule,
  DashboardData,
  ImpactLabel,
  NewsCategory,
  NewsItem,
  Recommendation,
  SearchResult,
  Stock,
  TrendPoint
} from "@/types/finance";
import {
  mockAlerts,
  mockCrypto,
  mockCurrencyPairs,
  mockNews,
  mockSectorPerformance,
  mockStocks,
  mockUser
} from "@/lib/data/mock-finance";

const positiveKeywords = ["lift", "gain", "accelerates", "strong", "higher", "rally"];
const negativeKeywords = ["slips", "risk", "drop", "cuts", "lower", "weak"];

const demoMode = process.env.NEXT_PUBLIC_DEMO_MODE !== "false";

const detectImpact = (item: NewsItem): ImpactLabel => {
  const text = `${item.title} ${item.summary}`.toLowerCase();

  if (positiveKeywords.some((keyword) => text.includes(keyword))) {
    return "Positive";
  }

  if (negativeKeywords.some((keyword) => text.includes(keyword))) {
    return "Negative";
  }

  return "Neutral";
};

const movingAverage = (series: TrendPoint[]) =>
  series.reduce((sum, point) => sum + point.value, 0) / series.length;

export const getTrendSignal = (stock: Stock) => {
  const short = movingAverage(stock.history["1W"]);
  const long = movingAverage(stock.history["1M"]);
  return short >= long ? "Uptrend" : "Downtrend";
};

export const getUserProfile = async () => mockUser;

export const getStockOverview = async (query?: string) => {
  const filtered = !query
    ? mockStocks
    : mockStocks.filter((stock) => {
        const normalized = query.toLowerCase();
        return (
          stock.symbol.toLowerCase().includes(normalized) ||
          stock.name.toLowerCase().includes(normalized) ||
          stock.sector.toLowerCase().includes(normalized)
        );
      });

  return {
    stocks: filtered,
    gainers: [...mockStocks].sort((a, b) => b.changePercent - a.changePercent).slice(0, 3),
    losers: [...mockStocks].sort((a, b) => a.changePercent - b.changePercent).slice(0, 3),
    sectors: mockSectorPerformance
  };
};

export const getStockBySymbol = async (symbol: string) =>
  mockStocks.find((stock) => stock.symbol.toLowerCase() === symbol.toLowerCase()) ?? null;

export const compareStocks = async (symbols: string[]) =>
  mockStocks.filter((stock) => symbols.includes(stock.symbol));

export const getNews = async (category?: NewsCategory) => {
  const feed = category ? mockNews.filter((item) => item.category === category) : mockNews;
  return feed.map((item) => ({
    ...item,
    impact: detectImpact(item),
    relatedStocks: item.relatedSymbols
      .map((symbol) => mockStocks.find((stock) => stock.symbol === symbol))
      .filter(Boolean)
  }));
};

export const getCurrencyPairs = async () => mockCurrencyPairs;

export const convertCurrency = async (from: string, to: string, amount: number) => {
  const pair =
    mockCurrencyPairs.find((item) => item.from === from && item.to === to) ??
    mockCurrencyPairs.find((item) => item.from === to && item.to === from);

  if (!pair) {
    return {
      rate: 1,
      result: amount
    };
  }

  const rate = pair.from === from ? pair.rate : 1 / pair.rate;
  return {
    rate,
    result: amount * rate
  };
};

export const getCryptoAssets = async () => mockCrypto;

export const getAlerts = async (): Promise<AlertRule[]> => mockAlerts;

export const getRecommendations = async (): Promise<Recommendation[]> => {
  const favorites = new Set(mockUser.preferences.favoriteStocks);
  const sectors = new Set(mockUser.preferences.favoriteSectors);

  return mockStocks
    .filter((stock) => sectors.has(stock.sector) && !favorites.has(stock.symbol))
    .slice(0, 3)
    .map((stock) => ({
      symbol: stock.symbol,
      reason: `You follow ${stock.sector.toLowerCase()} names, so ${stock.name} fits your profile.`
    }));
};

export const getDashboardData = async (): Promise<DashboardData> => {
  const topStock = [...mockStocks].sort((a, b) => b.changePercent - a.changePercent)[0];
  const watchlist = mockStocks.filter((stock) =>
    mockUser.watchlist.includes(stock.symbol)
  );
  const recommendations = await getRecommendations();

  return {
    marketStatus: "Open · US / India mixed-session coverage",
    topStock,
    trendingNews: mockNews[0],
    watchlist,
    sectorPerformance: mockSectorPerformance,
    recommendations
  };
};

export const getSearchResults = async (query: string): Promise<SearchResult[]> => {
  if (!query.trim()) return [];

  const normalized = query.toLowerCase();

  const stockResults: SearchResult[] = mockStocks
    .filter(
      (stock) =>
        stock.symbol.toLowerCase().includes(normalized) ||
        stock.name.toLowerCase().includes(normalized)
    )
    .map((stock) => ({
      kind: "stock",
      label: `${stock.symbol} · ${stock.name}`,
      value: stock.symbol,
      description: `${stock.sector} sector`
    }));

  const currencyResults: SearchResult[] = mockCurrencyPairs
    .filter((pair) => pair.pair.toLowerCase().includes(normalized))
    .map((pair) => ({
      kind: "currency",
      label: pair.pair,
      value: pair.pair,
      description: "Currency pair"
    }));

  const cryptoResults: SearchResult[] = mockCrypto
    .filter(
      (asset) =>
        asset.symbol.toLowerCase().includes(normalized) ||
        asset.name.toLowerCase().includes(normalized)
    )
    .map((asset) => ({
      kind: "crypto",
      label: `${asset.symbol} · ${asset.name}`,
      value: asset.symbol,
      description: "Crypto asset"
    }));

  return [...stockResults, ...currencyResults, ...cryptoResults].slice(0, 8);
};

export const getPlatformHealth = async () => ({
  demoMode,
  apiSources: [
    { name: "Stocks", status: demoMode ? "Mock adapter" : "Live adapter ready" },
    { name: "News", status: demoMode ? "Mock adapter" : "Live adapter ready" },
    { name: "Currency", status: demoMode ? "Mock adapter" : "Live adapter ready" },
    { name: "Crypto", status: demoMode ? "Mock adapter" : "Live adapter ready" }
  ]
});
