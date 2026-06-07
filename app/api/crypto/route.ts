import { NextResponse } from "next/server";
import { getCryptoAssets } from "@/lib/services/finance-service";

export async function GET() {
  const assets = await getCryptoAssets();
  return NextResponse.json(assets);
}
