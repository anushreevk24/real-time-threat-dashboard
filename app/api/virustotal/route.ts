import { NextResponse } from "next/server";

export async function GET() {
  const apiKey = process.env.VIRUSTOTAL_API_KEY;

  if (!apiKey) {
    return NextResponse.json(
      {
        success: false,
        error: "VirusTotal API key not found",
      },
      { status: 500 }
    );
  }

  try {
    const response = await fetch(
      "https://www.virustotal.com/api/v3/ip_addresses/8.8.8.8",
      {
        headers: {
          accept: "application/json",
          "x-apikey": apiKey,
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
    return NextResponse.json(
      {
        success: false,
        error: "Failed to fetch VirusTotal data",
      },
      { status: 500 }
    );
  }
}