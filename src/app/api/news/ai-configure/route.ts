import { NextRequest, NextResponse } from "next/server";

export const dynamic = "force-dynamic";

export async function POST(request: NextRequest) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ status: "error", message: "Invalid JSON payload." }, { status: 400 });
  }

  const djangoBackendUrl = process.env.DJANGO_BACKEND_URL || "http://127.0.0.1:8000";
  const adminToken = request.headers.get("x-osivault-admin-token")?.trim();
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    "x-osivault-client": "nextjs-proxy-gateway",
  };
  if (adminToken) {
    headers["X-OSIVault-Admin-Token"] = adminToken;
  }

  try {
    const res = await fetch(`${djangoBackendUrl}/api/news/ai-configure/`, {
      method: "POST",
      headers,
      body: JSON.stringify(body),
      signal: AbortSignal.timeout(25000),
    });

    const data = await res.json().catch(() => ({ status: "error", message: `Backend returned HTTP ${res.status}` }));
    return NextResponse.json(data, { status: res.status });
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : "Failed to connect to AI engine";
    return NextResponse.json({ status: "error", message: msg }, { status: 503 });
  }
}
