import { NextRequest, NextResponse } from "next/server";
import { getStockBySymbol, getStockOverview } from "@/lib/services/finance-service";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const symbol = searchParams.get("symbol");
  const query = searchParams.get("q") ?? undefined;

  if (symbol) {
    const stock = await getStockBySymbol(symbol);
    return NextResponse.json(stock);
  }

  const overview = await getStockOverview(query);
  return NextResponse.json(overview);
}
