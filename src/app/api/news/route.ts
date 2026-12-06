import { NextRequest, NextResponse } from "next/server";

export const dynamic = "force-dynamic";

/**
 * Transparent Next.js Proxy Gateway -> Django REST Framework News Backend
 * Pure Python handles all ingestion, classification, and persistence.
 */
export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const djangoBackendUrl = process.env.DJANGO_BACKEND_URL || "http://127.0.0.1:8000";
  const qs = searchParams.toString();
  const targetUrl = `${djangoBackendUrl}/api/news/${qs ? `?${qs}` : ""}`;

  const isForce = searchParams.get("forceRefresh")?.toLowerCase() === "true";

  try {
    const djangoRes = await fetch(targetUrl, {
      cache: "no-store",
      headers: { "x-osivault-client": "nextjs-proxy-gateway" },
      signal: AbortSignal.timeout(isForce ? 28000 : 12000),
    });

    if (djangoRes.ok) {
      const djangoData = await djangoRes.json();
      return NextResponse.json(djangoData, {
        headers: {
          "Cache-Control": "no-store, max-age=0",
          "X-OSIVault-Backend": "Django-REST-Framework-Python",
        },
      });
    }

    const errData = await djangoRes.json().catch(() => ({}));
    return NextResponse.json(
      { status: "error", message: errData.message || `Django error ${djangoRes.status}` },
      { status: djangoRes.status }
    );
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : "Django REST Framework backend unreachable";
    return NextResponse.json(
      { status: "error", message: msg, backend: "Django-REST-Framework-Python" },
      { status: 503 }
    );
  }
}
