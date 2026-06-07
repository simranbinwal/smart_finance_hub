import { NextRequest, NextResponse } from "next/server";
import { getNews } from "@/lib/services/finance-service";
import { NewsCategory } from "@/types/finance";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const category = searchParams.get("category") as NewsCategory | null;
  const feed = await getNews(category ?? undefined);
  return NextResponse.json(feed);
}
