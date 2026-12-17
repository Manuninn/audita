// Audita: radar de lanzamientos. Revisa en Apple Music los artistas que sigue la gente y avisa cuando sale algo nuevo.
// La llama pg_cron cada hora; revisa de a 30 artistas (los que hace más que no se miran).
import { createClient } from "npm:@supabase/supabase-js@2";
import webpush from "npm:web-push@3.6.7";

const sb = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);
const UA = { "User-Agent": "Audita/1.0 (https://manuninn.github.io/audita/)" };
const norm = (s: string) => (s || "").toLowerCase().normalize("NFD").replace(/[^a-z0-9]/g, "");
const strip = (n: string) => n.replace(/ - (EP|Single)$/, "");
const typeOf = (n: string) => / - EP$/.test(n) ? "EP" : / - Single$/.test(n) ? "Single" : "Album";
const get = async (u: string) => (await fetch(u, { headers: UA })).json();

Deno.serve(async (req) => {
  const { data } = await sb.rpc("push_config");
  const cfg = data as Record<string, string> | null;
  if (!cfg || req.headers.get("x-audita-hook") !== cfg.audita_hook_secret) return new Response("forbidden", { status: 403 });
  webpush.setVapidDetails("https://manuninn.github.io/audita/", cfg.audita_vapid_public, cfg.audita_vapid_private);

  // artistas seguidos → lista de claves
  const { data: fol } = await sb.from("artist_follows").select("user_id,name");
  const byKey = new Map<string, { name: string; users: Set<string> }>();
  for (const f of fol || []) {
    const k = norm(f.name); if (k.length < 2) continue;
    const x = byKey.get(k) || { name: f.name, users: new Set<string>() }; x.users.add(f.user_id); byKey.set(k, x);
  }
  if (!byKey.size) return new Response("nofollows");
  await sb.from("radar_artists").upsert([...byKey].map(([key, x]) => ({ key, name: x.name })), { onConflict: "key", ignoreDuplicates: true });
  const { data: batch } = await sb.from("radar_artists").select("key,name,itid").in("key", [...byKey.keys()]).order("checked_at", { ascending: true, nullsFirst: true }).limit(30);

  const today = new Date(), from = new Date(Date.now() - 3 * 864e5).toISOString().slice(0, 10), to = new Date(Date.now() + 864e5).toISOString().slice(0, 10);
  const found: { key: string; name: string; id: string; title: string; type: string; img: string; date: string }[] = [];
  for (const a of batch || []) {
    try {
      let itid = a.itid as string | null;
      if (!itid) {
        const j = await get(`https://itunes.apple.com/search?entity=musicArtist&limit=5&country=ar&term=${encodeURIComponent(a.name)}`);
        const m = (j.results || []).find((r: Record<string, string>) => norm(r.artistName) === a.key);
        itid = m ? String(m.artistId) : "";
      }
      if (itid) {
        const j = await get(`https://itunes.apple.com/lookup?id=${itid}&entity=album&sort=recent&limit=8&country=ar`);
        for (const c of j.results || []) {
          if (c.wrapperType !== "collection") continue;
          const d = String(c.releaseDate || "").slice(0, 10);
          if (d >= from && d <= to) found.push({ key: a.key, name: a.name, id: String(c.collectionId), title: strip(c.collectionName || ""), type: typeOf(c.collectionName || ""), img: String(c.artworkUrl100 || "").replace(/\/\d+x\d+bb\./, "/600x600bb."), date: d });
        }
      }
      await sb.from("radar_artists").update({ itid, checked_at: today.toISOString() }).eq("key", a.key);
    } catch { /* sigue con el próximo */ }
  }

  let sent = 0, fresh = 0;
  for (const r of found) {
    const { error } = await sb.from("radar_sent").insert({ key: r.key, collection_id: r.id });
    if (error) continue; // ya avisado
    fresh++;
    const tk = norm(r.name) + "|" + norm(r.title);
    await sb.from("releases").upsert({ key: tk, title: r.title, artist: r.name, itid: r.id, img: r.img, date: r.date, type: r.type, score: 40, src: "radar" }, { onConflict: "key", ignoreDuplicates: true });
    const users = [...(byKey.get(r.key)?.users || [])];
    if (!users.length) continue;
    const { data: subs } = await sb.from("push_subs").select("endpoint,p256dh,auth,lang").in("user_id", users);
    for (const s of subs || []) {
      const en = s.lang === "en";
      const payload = { title: en ? `New from ${r.name}` : `Salió lo nuevo de ${r.name}`, body: `${r.title}${r.type !== "Album" ? " (" + r.type + ")" : ""}`, url: `https://manuninn.github.io/audita/#disco-i${r.id}` };
      try { await webpush.sendNotification({ endpoint: s.endpoint, keys: { p256dh: s.p256dh, auth: s.auth } }, JSON.stringify(payload), { TTL: 86400 }); sent++; }
      catch (e) { const c = (e as { statusCode?: number }).statusCode; if (c === 404 || c === 410) await sb.from("push_subs").delete().eq("endpoint", s.endpoint); }
    }
  }
  // shows anunciados (los carga la tarea semanal): avisar a quien sigue al artista y tiene esa zona
  let shows = 0;
  const { data: ann } = await sb.from("show_alerts").select("id,artist,artist_key,date,venue,city,zone").eq("pushed", false).gte("date", today.toISOString().slice(0, 10)).limit(40);
  for (const s of ann || []) {
    await sb.from("show_alerts").update({ pushed: true }).eq("id", s.id);
    const users = [...(byKey.get(s.artist_key)?.users || [])];
    if (!users.length) continue;
    const { data: profs } = await sb.from("profiles").select("id,zones").in("id", users);
    const ok = (profs || []).filter((p) => !s.zone || (p.zones || []).includes(s.zone)).map((p) => p.id);
    if (!ok.length) continue;
    const { data: subs } = await sb.from("push_subs").select("endpoint,p256dh,auth,lang").in("user_id", ok);
    const d = new Date(s.date + "T12:00:00Z");
    for (const x of subs || []) {
      const en = x.lang === "en";
      const when = d.toLocaleDateString(en ? "en-US" : "es-AR", { day: "numeric", month: "long", timeZone: "UTC" });
      const payload = { title: en ? `${s.artist} announced a show` : `${s.artist} anunció un show`, body: `${when} · ${[s.venue, s.city].filter(Boolean).join(", ")}`, url: "https://manuninn.github.io/audita/#shows" };
      try { await webpush.sendNotification({ endpoint: x.endpoint, keys: { p256dh: x.p256dh, auth: x.auth } }, JSON.stringify(payload), { TTL: 86400 }); shows++; }
      catch (e) { const c = (e as { statusCode?: number }).statusCode; if (c === 404 || c === 410) await sb.from("push_subs").delete().eq("endpoint", x.endpoint); }
    }
  }
  return new Response(JSON.stringify({ checked: batch?.length || 0, found: found.length, fresh, sent, shows }), { headers: { "Content-Type": "application/json" } });
});
