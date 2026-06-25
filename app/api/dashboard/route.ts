import { NextResponse } from "next/server";

const VT_API_KEY = process.env.VIRUSTOTAL_API_KEY;
const ABUSE_API_KEY = process.env.ABUSEIPDB_API_KEY;
const OTX_API_KEY = process.env.OTX_API_KEY;

export async function GET() {
  try {
    const ip = "8.8.8.8";

    // Fetch all APIs in parallel
    const [vtRes, abuseRes, otxRes] = await Promise.all([
      fetch(`https://www.virustotal.com/api/v3/ip_addresses/${ip}`, {
        headers: {
          "x-apikey": VT_API_KEY!,
        },
        cache: "no-store",
      }),

      fetch(
        `https://api.abuseipdb.com/api/v2/check?ipAddress=${ip}&maxAgeInDays=90`,
        {
          headers: {
            Key: ABUSE_API_KEY!,
            Accept: "application/json",
          },
          cache: "no-store",
        }
      ),

      fetch(
        `https://otx.alienvault.com/api/v1/indicators/IPv4/${ip}/general`,
        {
          headers: {
            "X-OTX-API-KEY": OTX_API_KEY!,
          },
          cache: "no-store",
        }
      ),
    ]);

    const virusTotal = await vtRes.json();
    const abuse = await abuseRes.json();
    const otx = await otxRes.json();

    const stats =
      virusTotal.data?.attributes?.last_analysis_stats ?? {};

    const abuseScore =
      abuse.data?.abuseConfidenceScore ?? 0;

    const pulseCount =
      otx.pulse_info?.count ?? 0;

    return NextResponse.json({
      summary: {
        critical: stats.malicious ?? 0,
        high: stats.suspicious ?? 0,
        medium: stats.undetected ?? 0,
        low: stats.harmless ?? 0,
      },

      categories: [
        {
          type: "Malware",
          count: stats.malicious ?? 0,
        },
        {
          type: "Suspicious",
          count: stats.suspicious ?? 0,
        },
        {
          type: "Undetected",
          count: stats.undetected ?? 0,
        },
        {
          type: "Harmless",
          count: stats.harmless ?? 0,
        },
      ],

      liveThreats: [
        {
          ip,
          country: abuse.data?.countryCode ?? "Unknown",
          severity:
            abuseScore > 80
              ? "Critical"
              : abuseScore > 50
              ? "High"
              : abuseScore > 20
              ? "Medium"
              : "Low",
          source: "VirusTotal + AbuseIPDB + OTX",
          time: "Live",
          abuseScore,
          pulseCount,
        },
      ],
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        error: "Failed to fetch dashboard data",
      },
      { status: 500 }
    );
  }
}