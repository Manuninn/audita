// Audita: pasa las búsquedas al catálogo de Apple (iTunes Search API) sin meter scripts de terceros en la app.
const ALLOW = new Set(["term", "id", "media", "entity", "limit", "country", "attribute"]);
const CORS = { "Access-Control-Allow-Origin": "*", "Access-Control-Allow-Headers": "authorization, apikey, x-client-info, content-type" };

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response(null, { headers: CORS });
  const u = new URL(req.url);
  const op = u.searchParams.get("op") === "lookup" ? "lookup" : "search";
  const q = new URLSearchParams();
  for (const [k, v] of u.searchParams) if (ALLOW.has(k) && v.length < 200) q.set(k, v);
  try {
    const r = await fetch(`https://itunes.apple.com/${op}?${q}`, { headers: { "User-Agent": "Audita/1.0" } });
    const body = await r.text();
    return new Response(body, { status: r.status, headers: { ...CORS, "Content-Type": "application/json", "Cache-Control": "public, max-age=3600" } });
  } catch {
    return new Response('{"results":[]}', { status: 502, headers: { ...CORS, "Content-Type": "application/json" } });
  }
});
