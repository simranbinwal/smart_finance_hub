import { NextResponse } from "next/server";
import { getRecommendations } from "@/lib/services/finance-service";

export async function GET() {
  const recommendations = await getRecommendations();
  return NextResponse.json(recommendations);
}
