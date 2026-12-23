import { NextResponse } from "next/server";
import { telemetry } from "@/fixtures/profile";

export const dynamic = "force-dynamic";

export async function GET() {
  return NextResponse.json(
    {
      ...telemetry,
      updatedAt: new Date().toISOString(),
      sample: true,
    },
    {
      headers: { "Cache-Control": "no-store" },
    },
  );
}
