import { NextResponse } from "next/server";
import { getAlerts } from "@/lib/services/finance-service";

export async function GET() {
  const alerts = await getAlerts();
  return NextResponse.json(alerts);
}
