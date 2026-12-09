import { NextResponse } from "next/server";

export function GET() {
  return NextResponse.json(
    {
      status: "closed",
      service: "DESA Gala Seat Reservation API",
      message: "Gala seat reservations are closed because the event is sold out.",
    },
    {
      headers: {
        "Cache-Control": "no-store",
      },
    },
  );
}

export function POST() {
  return NextResponse.json(
    {
      success: false,
      error: "Gala seat reservations are closed because the event is sold out.",
    },
    {
      status: 410,
      headers: {
        "Cache-Control": "no-store",
      },
    },
  );
}
