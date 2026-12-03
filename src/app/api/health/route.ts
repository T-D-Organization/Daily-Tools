import { NextResponse } from "next/server";

export function GET() {
  return NextResponse.json({
    status: "ok",
    application: "DailyTools",
    phase: 1,
    timestamp: new Date().toISOString(),
  });
}
