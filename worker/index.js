// Cloudflare Worker: proxy between the GitHub Pages site and the Gemini API.
// The API key lives ONLY in the Worker's secret GEMINI_API_KEY — never in this repo.
// Paste this file into the Cloudflare dashboard (Worker → Edit code) and deploy.

const ALLOWED_ORIGINS = [
  "https://campbell730233-vlyon.github.io", // GitHub Pages site
  "http://localhost:5500",                  // local testing (VS Code Live Server)
  "http://127.0.0.1:5500",
];

const GEMINI_URL =
  "https://generativelanguage.googleapis.com/v1beta/openai/chat/completions";
const MODEL = "gemini-2.5-flash";

function corsHeaders(origin) {
  return {
    "Access-Control-Allow-Origin": ALLOWED_ORIGINS.includes(origin) ? origin : ALLOWED_ORIGINS[0],
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
  };
}

export default {
  async fetch(req, env) {
    const origin = req.headers.get("Origin") || "";
    const cors = corsHeaders(origin);

    if (req.method === "OPTIONS") return new Response(null, { headers: cors });
    if (req.method !== "POST") return new Response("Method not allowed", { status: 405, headers: cors });
    if (!ALLOWED_ORIGINS.includes(origin)) return new Response("Forbidden", { status: 403, headers: cors });

    let messages;
    try {
      ({ messages } = await req.json());
    } catch {
      return new Response("Bad request", { status: 400, headers: cors });
    }
    if (!Array.isArray(messages) || messages.length === 0 || messages.length > 20) {
      return new Response("Bad request", { status: 400, headers: cors });
    }

    const upstream = await fetch(GEMINI_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${env.GEMINI_API_KEY}`,
      },
      body: JSON.stringify({ model: MODEL, messages, max_tokens: 800 }),
    });

    return new Response(upstream.body, {
      status: upstream.status,
      headers: { ...cors, "Content-Type": "application/json" },
    });
  },
};
