import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

export async function GET() {
  const djangoBackendUrl = process.env.DJANGO_BACKEND_URL || "http://127.0.0.1:8000";
  try {
    const res = await fetch(`${djangoBackendUrl}/api/news/ai-status/`, {
      cache: "no-store",
      headers: { "x-osivault-client": "nextjs-proxy-gateway" },
      signal: AbortSignal.timeout(4000),
    });
    if (res.ok) {
      const data = await res.json();
      return NextResponse.json(data);
    }
  } catch {
    // Fallback response
  }

  return NextResponse.json({
    status: "success",
    activeAI: {
      provider: "builtin",
      displayName: "OSIVault Autonomous Synthesis Core (Verified Free Engine)",
      model: "osivault-zero-trust-v2.4",
      isFree: true,
      quota: "Instant • Zero API Key Required • 100% Free",
      status: "READY",
    },
    supportedFreeProviders: [
      {
        id: "gemini",
        name: "Google Gemini 2.0 Flash / 1.5 Pro",
        freeQuota: "15 RPM • 1,500 Requests/Day • 1M Context",
        instructions: "Get free API key in 30 seconds at https://aistudio.google.com",
        getKeyUrl: "https://aistudio.google.com/app/apikey",
        isConfigured: false,
      },
      {
        id: "groq",
        name: "Groq Cloud (Llama 3.3 70B Versatile)",
        freeQuota: "30 RPM • Ultra-Fast 500+ tok/s • 100% Free",
        instructions: "Get free API key at https://console.groq.com",
        getKeyUrl: "https://console.groq.com/keys",
        isConfigured: false,
      },
      {
        id: "ollama",
        name: "Local Ollama (Offline AI)",
        freeQuota: "Unlimited • Runs on your machine • Zero Cloud",
        instructions: "Run 'ollama run qwen2.5-coder' or 'ollama run llama3.1'",
        getKeyUrl: "https://ollama.ai",
        isConfigured: false,
      },
    ],
  });
}
