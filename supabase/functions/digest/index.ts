// Audita: "Viernes de discos". Manda un aviso con los lanzamientos de la semana a quien tenga avisos activados.
// La llama pg_cron los viernes a las 10 (hora de Buenos Aires) con la clave compartida de Vault.
import { createClient } from "npm:@supabase/supabase-js@2";
import webpush from "npm:web-push@3.6.7";

const sb = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);

Deno.serve(async (req) => {
  const { data } = await sb.rpc("push_config");
  const cfg = data as Record<string, string> | null;
  if (!cfg || req.headers.get("x-audita-hook") !== cfg.audita_hook_secret) return new Response("forbidden", { status: 403 });
  webpush.setVapidDetails("https://manuninn.github.io/audita/", cfg.audita_vapid_public, cfg.audita_vapid_private);

  const since = new Date(Date.now() - 7 * 864e5).toISOString().slice(0, 10);
  const { data: rel } = await sb.from("releases").select("title,artist").gte("date", since).order("score", { ascending: false }).limit(50);
  if (!rel?.length) return new Response("norel");
  const top = rel.slice(0, 3).map((r) => `${r.artist} – ${r.title}`);
  const { data: subs } = await sb.from("push_subs").select("endpoint,p256dh,auth,lang,user_id");
  let sent = 0;
  for (const s of subs || []) {
    const en = s.lang === "en";
    const payload = {
      title: en ? "New Music Friday 💿" : "Viernes de discos 💿",
      body: (en ? `${rel.length} new records this week: ` : `Salieron ${rel.length} discos esta semana: `) + top.join(", ") + "…",
      url: "https://manuninn.github.io/audita/#nuevos",
    };
    try { await webpush.sendNotification({ endpoint: s.endpoint, keys: { p256dh: s.p256dh, auth: s.auth } }, JSON.stringify(payload), { TTL: 43200 }); sent++; }
    catch (e) { const c = (e as { statusCode?: number }).statusCode; if (c === 404 || c === 410) await sb.from("push_subs").delete().eq("endpoint", s.endpoint); }
  }
  return new Response(JSON.stringify({ sent, n: rel.length }));
});
