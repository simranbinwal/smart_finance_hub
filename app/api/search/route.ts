import { NextRequest, NextResponse } from "next/server";
import { getSearchResults } from "@/lib/services/finance-service";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const query = searchParams.get("q") ?? "";
  const results = await getSearchResults(query);
  return NextResponse.json(results);
}
