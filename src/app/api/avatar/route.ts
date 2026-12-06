import { NextRequest, NextResponse } from "next/server";

export const dynamic = "force-dynamic";

/**
 * Transparent Next.js Proxy Gateway -> Django REST Framework ARIA Brain Backend
 * All RAG knowledge, NLP parsing, and module intelligence execute 100% in Python.
 */
export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const query = String(body.query || "").trim();
    const activeModuleSlug = body.activeModuleSlug ? String(body.activeModuleSlug) : undefined;

    if (!query) {
      return NextResponse.json(
        { status: "error", message: "Query text is required." },
        { status: 400 }
      );
    }

    const djangoBackendUrl = process.env.DJANGO_BACKEND_URL || "http://127.0.0.1:8000";
    const djangoRes = await fetch(`${djangoBackendUrl}/api/avatar/`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-osivault-client": "nextjs-proxy-gateway",
      },
      body: JSON.stringify({ query, activeModuleSlug }),
      signal: AbortSignal.timeout(8000),
    });

    if (djangoRes.ok) {
      const djangoData = await djangoRes.json();
      return NextResponse.json(djangoData, {
        headers: { "X-OSIVault-Backend": "Django-REST-Framework-Python" },
      });
    }

    const errData = await djangoRes.json().catch(() => ({}));
    return NextResponse.json(
      { status: "error", message: errData.message || `Django avatar error ${djangoRes.status}` },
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
