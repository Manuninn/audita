// Audita: arma la lista de lanzamientos recientes para la pestaña Nuevos.
// Fuentes: rankings de Apple Music (AR, US, MX, ES) + discos con artículo en Wikipedia (Wikidata).
// La llama pg_cron 3 veces por día con la clave compartida de Vault.
import { createClient } from "npm:@supabase/supabase-js@2";

const sb = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);
const UA = { "User-Agent": "Audita/1.0 (https://manuninn.github.io/audita/)" };
const DAYS = 75;

// Mismas reglas que tkeyOf() en app.js, para cruzar con los diarios
const norm = (s: string) => (s || "").toLowerCase().normalize("NFD").replace(/[^a-z0-9]/g, "");
const mainArtist = (a: string) => (a || "").split(/,|\s+(?:feat\.?|ft\.?)\s+/i)[0].trim();
const cleanTitle = (t: string) => (t || "").replace(/\s+-\s+.*(remaster|version|live|mono|stereo|edit|mix).*$/i, "")
  .replace(/\s*[\(\[](feat|ft|with|remaster|live|mono|stereo|bonus|demo|edit)[^\)\]]*[\)\]]/ig, "").trim();
const tkey = (artist: string, title: string) => norm(mainArtist(artist)) + "|" + norm(cleanTitle(title));
const typeOf = (n: string) => / - EP$/.test(n) ? "EP" : / - Single$/.test(n) ? "Single" : "Album";
const strip = (n: string) => n.replace(/ - (EP|Single)$/, "");
const GENRE_SKIP = new Set(["Música", "Music"]);
const GEN: Record<string, string> = { Latin: "Música latina", Electronic: "Electrónica", Alternative: "Alternativa", Soundtrack: "Bandas sonoras",
  "Singer/Songwriter": "Cantautor", "Regional Mexicano": "Música mexicana", "Hard Rock": "Hard rock", Classical: "Clásica", Jazz: "Jazz", Country: "Country" };

type Rel = { key: string; title: string; artist: string; itid: string; img: string; date: string; type: string; genres: string[]; charts: Record<string, number>; score: number; src: string };

Deno.serve(async (req) => {
  const { data: cfg } = await sb.rpc("push_config");
  if (!cfg || req.headers.get("x-audita-hook") !== (cfg as Record<string, string>).audita_hook_secret) return new Response("forbidden", { status: 403 });

  const since = new Date(Date.now() - DAYS * 864e5).toISOString().slice(0, 10);
  const out = new Map<string, Rel>();
  const add = (r: Rel) => {
    const o = out.get(r.key);
    if (!o) { out.set(r.key, r); return; }
    o.charts = { ...o.charts, ...r.charts };
    o.itid ||= r.itid; o.img ||= r.img; o.genres = o.genres.length ? o.genres : r.genres;
    o.score += r.score; o.src = [...new Set([...o.src.split(","), ...r.src.split(",")])].filter(Boolean).join(",");
  };
  const log: string[] = [];

  // 1. Rankings de Apple Music
  for (const [cc, w] of [["ar", 1.5], ["us", 1], ["mx", 0.8], ["es", 0.8]] as [string, number][]) {
    try {
      const j = await (await fetch(`https://rss.marketingtools.apple.com/api/v2/${cc}/music/most-played/100/albums.json`, { headers: UA })).json();
      const res = j?.feed?.results || [];
      res.forEach((x: Record<string, unknown>, i: number) => {
        const d = String(x.releaseDate || "");
        if (!d || d < since) return;
        const name = String(x.name || ""), artist = String(x.artistName || "");
        const k = tkey(artist, strip(name)); if (k.length < 3) return;
        add({ key: k, title: strip(name), artist, itid: String(x.id || ""), img: String(x.artworkUrl100 || "").replace(/\/\d+x\d+bb\./, "/600x600bb."),
          date: d, type: typeOf(name), genres: ((x.genres as { name: string }[]) || []).map((g) => GEN[g.name] || g.name).filter((g) => !GENRE_SKIP.has(g)).slice(0, 3),
          charts: { [cc]: i + 1 }, score: Math.round((101 - i) * w), src: "apple" });
      });
      log.push(`${cc}:${res.length}`);
    } catch (e) { log.push(`${cc}:err`); }
  }

  // 2. Wikidata: discos con artículo en Wikipedia salidos hace poco
  try {
    const q = `SELECT ?albumLabel ?artistLabel ?date ?sl WHERE { ?album wdt:P31 wd:Q482994; wdt:P577 ?date; wikibase:sitelinks ?sl. FILTER(?sl > 2)
 FILTER(?date >= "${since}T00:00:00Z"^^xsd:dateTime && ?date <= NOW()) ?album wdt:P175 ?artist.
 SERVICE wikibase:label { bd:serviceParam wikibase:language "es,en". } } ORDER BY DESC(?sl) LIMIT 60`;
    const j = await (await fetch("https://query.wikidata.org/sparql?format=json&query=" + encodeURIComponent(q), { headers: { ...UA, Accept: "application/sparql-results+json" } })).json();
    let n = 0;
    for (const b of j?.results?.bindings || []) {
      const title = b.albumLabel?.value, artist = b.artistLabel?.value, date = String(b.date?.value || "").slice(0, 10);
      if (!title || !artist || /^Q\d+$/.test(title)) continue;
      const k = tkey(artist, title); if (k.length < 3) continue;
      add({ key: k, title, artist, itid: "", img: "", date, type: "Album", genres: [], charts: {}, score: Math.min(150, (+b.sl?.value || 0) * 6), src: "wikidata" }); n++;
    }
    log.push(`wd:${n}`);
  } catch { log.push("wd:err"); }

  // 3. Tapas y género de Apple para los de Wikidata que no tienen
  let filled = 0;
  for (const r of out.values()) {
    if (r.img || filled >= 30) continue;
    try {
      const j = await (await fetch(`https://itunes.apple.com/search?media=music&entity=album&limit=3&country=us&term=${encodeURIComponent(mainArtist(r.artist) + " " + r.title)}`, { headers: UA })).json();
      const c = (j.results || []).find((c: Record<string, string>) => tkey(c.artistName, strip(c.collectionName || "")) === r.key);
      if (c) { r.itid = String(c.collectionId); r.img = String(c.artworkUrl100 || "").replace(/\/\d+x\d+bb\./, "/600x600bb."); if (!r.genres.length && c.primaryGenreName) r.genres = [GEN[c.primaryGenreName] || c.primaryGenreName]; }
      filled++;
    } catch { /* sigue */ }
  }

  const rows = [...out.values()].map((r) => ({ ...r, updated_at: new Date().toISOString() }));
  if (rows.length) {
    // lo que ya no está en los rankings pierde peso de a poco
    await sb.rpc("releases_decay");
    const { error } = await sb.from("releases").upsert(rows, { onConflict: "key" });
    if (error) return new Response("db " + error.message, { status: 500 });
  }
  await sb.from("releases").delete().lt("date", new Date(Date.now() - 120 * 864e5).toISOString().slice(0, 10));
  return new Response(JSON.stringify({ n: rows.length, log }), { headers: { "Content-Type": "application/json" } });
});
