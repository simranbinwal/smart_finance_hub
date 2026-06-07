import { NextResponse } from "next/server";

export async function POST() {
  return NextResponse.json({
    ok: true,
    message: "Login endpoint scaffolded. Connect this route to Prisma and secure password checks."
  });
}
