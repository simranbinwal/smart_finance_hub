import { NextResponse } from "next/server";

export async function POST() {
  return NextResponse.json({
    ok: true,
    message: "Register endpoint scaffolded. Connect this route to Prisma user creation."
  });
}
