import { NextRequest, NextResponse } from "next/server";
import { convertCurrency, getCurrencyPairs } from "@/lib/services/finance-service";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const from = searchParams.get("from");
  const to = searchParams.get("to");
  const rawAmount = searchParams.get("amount");
  const amount = Number(rawAmount ?? "0");

  if (from && to && rawAmount !== null) {
    const conversion = await convertCurrency(from, to, amount);
    return NextResponse.json(conversion);
  }

  const pairs = await getCurrencyPairs();
  return NextResponse.json(pairs);
}
