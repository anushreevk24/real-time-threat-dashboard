import { NextResponse } from "next/server";

const API_KEY = process.env.ABUSEIPDB_API_KEY;

export async function GET() {
  if (!API_KEY) {
    return NextResponse.json(
      { error: "AbuseIPDB API key missing" },
      { status: 500 }
    );
  }

  try {
    const response = await fetch(
      "https://api.abuseipdb.com/api/v2/check?ipAddress=8.8.8.8&maxAgeInDays=90",
      {
        headers: {
          Key: API_KEY,
          Accept: "application/json",
        },
        cache: "no-store",
      }
    );

    const data = await response.json();

    return NextResponse.json({
      success: true,
      data,
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        success: false,
        error: "Failed to fetch AbuseIPDB data",
      },
      { status: 500 }
    );
  }
}