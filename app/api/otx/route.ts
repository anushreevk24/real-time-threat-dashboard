import { NextResponse } from "next/server";

const API_KEY = process.env.OTX_API_KEY;

export async function GET() {
  if (!API_KEY) {
    return NextResponse.json(
      { error: "OTX API key missing" },
      { status: 500 }
    );
  }

  try {
    const response = await fetch(
      "https://otx.alienvault.com/api/v1/indicators/IPv4/8.8.8.8/general",
      {
        headers: {
          "X-OTX-API-KEY": API_KEY,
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
        error: "Failed to fetch OTX data",
      },
      { status: 500 }
    );
  }
}