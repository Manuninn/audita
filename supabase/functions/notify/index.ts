// Audita: manda avisos al celular cuando alguien comenta o da me gusta a una reseña.
// Lo llama un disparador de la base (notify_push) con una clave compartida guardada en Vault.
import { createClient } from "npm:@supabase/supabase-js@2";
import webpush from "npm:web-push@3.6.7";

const sb = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);
let cfg: Record<string, string> | null = null;

Deno.serve(async (req) => {
  if (req.method !== "POST") return new Response("no", { status: 405 });
  if (!cfg) {
    const { data, error } = await sb.rpc("push_config");
    if (error || !data) return new Response("config", { status: 500 });
    cfg = data as Record<string, string>;
    webpush.setVapidDetails("https://manuninn.github.io/audita/", cfg.audita_vapid_public, cfg.audita_vapid_private);
  }
  if (req.headers.get("x-audita-hook") !== cfg.audita_hook_secret) return new Response("forbidden", { status: 403 });
  const { type, record } = await req.json();
  if (!record?.owner || record.owner === record.user_id) return new Response("skip");

  // Agrupar: como mucho un aviso de me gusta cada 15 min y uno de comentarios cada 3 min por persona.
  const kind = type === "comments" ? "c" : "l";
  const gap = (kind === "c" ? 3 : 15) * 60_000;
  const { data: last } = await sb.from("push_log").select("sent_at").eq("user_id", record.owner).eq("kind", kind).maybeSingle();
  if (last && Date.now() - new Date(last.sent_at).getTime() < gap) return new Response("throttled");
  await sb.from("push_log").upsert({ user_id: record.owner, kind, sent_at: new Date().toISOString() });

  const [{ data: who }, { data: log }, { data: subs }] = await Promise.all([
    sb.from("profiles").select("username,name").eq("id", record.user_id).maybeSingle(),
    sb.from("logs").select("title").eq("user_id", record.owner).eq("album_id", record.album_id).maybeSingle(),
    sb.from("push_subs").select("endpoint,p256dh,auth,lang").eq("user_id", record.owner),
  ]);
  if (!subs?.length) return new Response("nosubs");
  const name = who?.name || "@" + (who?.username || "");
  const title = log?.title || "";
  const url = `https://manuninn.github.io/audita/#resena-${record.owner}-${encodeURIComponent(record.album_id)}`;

  await Promise.all(subs.map(async (s) => {
    const en = s.lang === "en";
    const payload = type === "comments"
      ? { title: en ? `${name} commented on ${title}` : `${name} comentó tu reseña de ${title}`, body: String(record.body || "").slice(0, 140), url }
      : { title: en ? `${name} liked your review` : `A ${name} le gustó tu reseña`, body: title, url };
    try {
      await webpush.sendNotification({ endpoint: s.endpoint, keys: { p256dh: s.p256dh, auth: s.auth } }, JSON.stringify(payload), { TTL: 86400 });
    } catch (e) {
      const code = (e as { statusCode?: number }).statusCode;
      if (code === 404 || code === 410) await sb.from("push_subs").delete().eq("endpoint", s.endpoint);
    }
  }));
  return new Response("ok");
});
