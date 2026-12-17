-- Audita: cuentas, diario sincronizado, amigos y comentarios.
-- Pegar entero en Supabase → SQL Editor → Run. Se puede correr más de una vez.

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  username text unique not null check (username ~ '^[a-z0-9_.]{3,24}$'),
  name text not null default '',
  bio text not null default '' check (length(bio) <= 300),
  photo text not null default '' check (length(photo) <= 120000),
  top5 jsonb not null default '[]',
  updated_at timestamptz not null default now()
);

create table if not exists public.logs (
  user_id uuid not null references public.profiles(id) on delete cascade,
  album_id text not null check (length(album_id) <= 80),
  title text not null default '',
  artist text not null default '',
  artist_id text not null default '',
  mbid text not null default '',
  img text not null default '',
  year text not null default '',
  rating numeric(2,1) not null default 0 check (rating between 0 and 5),
  review text not null default '' check (length(review) <= 20000),
  listened date,
  logged boolean not null default false,
  fav boolean not null default false,
  backlog boolean not null default false,
  data jsonb not null default '{}',
  updated_at timestamptz not null default now(),
  primary key (user_id, album_id)
);
create index if not exists logs_feed on public.logs (user_id, updated_at desc);

create table if not exists public.follows (
  follower uuid not null references public.profiles(id) on delete cascade,
  followee uuid not null references public.profiles(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (follower, followee),
  check (follower <> followee)
);

create table if not exists public.comments (
  id bigint generated always as identity primary key,
  user_id uuid not null default auth.uid() references public.profiles(id) on delete cascade,
  owner uuid not null,
  album_id text not null,
  body text not null check (length(body) between 1 and 2000),
  created_at timestamptz not null default now(),
  foreign key (owner, album_id) references public.logs(user_id, album_id) on delete cascade
);
create index if not exists comments_review on public.comments (owner, album_id, created_at);

-- Seguridad: cada uno escribe solo lo suyo; los perfiles y reseñas los ven los usuarios con cuenta.
alter table public.profiles enable row level security;
alter table public.logs enable row level security;
alter table public.follows enable row level security;
alter table public.comments enable row level security;

drop policy if exists "ver perfiles" on public.profiles;
create policy "ver perfiles" on public.profiles for select to anon, authenticated using (true);
drop policy if exists "editar mi perfil" on public.profiles;
create policy "editar mi perfil" on public.profiles for update to authenticated using (id = auth.uid()) with check (id = auth.uid());
drop policy if exists "crear mi perfil" on public.profiles;
create policy "crear mi perfil" on public.profiles for insert to authenticated with check (id = auth.uid());

drop policy if exists "ver diarios" on public.logs;
create policy "ver diarios" on public.logs for select to authenticated using (true);
drop policy if exists "escribir mi diario" on public.logs;
create policy "escribir mi diario" on public.logs for all to authenticated using (user_id = auth.uid()) with check (user_id = auth.uid());

drop policy if exists "ver seguidos" on public.follows;
create policy "ver seguidos" on public.follows for select to authenticated using (true);
drop policy if exists "seguir" on public.follows;
create policy "seguir" on public.follows for insert to authenticated with check (follower = auth.uid());
drop policy if exists "dejar de seguir" on public.follows;
create policy "dejar de seguir" on public.follows for delete to authenticated using (follower = auth.uid());

drop policy if exists "ver comentarios" on public.comments;
create policy "ver comentarios" on public.comments for select to authenticated using (true);
drop policy if exists "comentar" on public.comments;
create policy "comentar" on public.comments for insert to authenticated with check (user_id = auth.uid());
drop policy if exists "borrar comentario" on public.comments;
create policy "borrar comentario" on public.comments for delete to authenticated using (user_id = auth.uid() or owner = auth.uid());

-- Al crear la cuenta se arma el perfil con el usuario elegido.
create or replace function public.handle_new_user() returns trigger
language plpgsql security definer set search_path = public as $$
declare u text := lower(coalesce(new.raw_user_meta_data->>'username', ''));
begin
  if u !~ '^[a-z0-9_.]{3,24}$' or exists (select 1 from public.profiles where username = u) then
    u := 'user' || substr(replace(new.id::text, '-', ''), 1, 8);
  end if;
  insert into public.profiles (id, username, name)
  values (new.id, u, coalesce(new.raw_user_meta_data->>'name', ''))
  on conflict (id) do nothing;
  return new;
end $$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users
  for each row execute function public.handle_new_user();
revoke execute on function public.handle_new_user() from public, anon, authenticated;

-- ===== Parte 2: comunidad (promedio del público, me gusta, tendencias) =====
alter table public.logs add column if not exists tkey text not null default '';
create index if not exists logs_mbid on public.logs (mbid) where mbid <> '';
create index if not exists logs_tkey on public.logs (tkey);
create index if not exists logs_recent on public.logs (updated_at desc);

create table if not exists public.likes (
  user_id uuid not null default auth.uid() references public.profiles(id) on delete cascade,
  owner uuid not null,
  album_id text not null,
  created_at timestamptz not null default now(),
  primary key (user_id, owner, album_id),
  foreign key (owner, album_id) references public.logs(user_id, album_id) on delete cascade
);
create index if not exists likes_review on public.likes (owner, album_id);
alter table public.likes enable row level security;
drop policy if exists "ver me gusta" on public.likes;
create policy "ver me gusta" on public.likes for select to authenticated using (true);
drop policy if exists "dar me gusta" on public.likes;
create policy "dar me gusta" on public.likes for insert to authenticated with check (user_id = auth.uid());
drop policy if exists "sacar me gusta" on public.likes;
create policy "sacar me gusta" on public.likes for delete to authenticated using (user_id = auth.uid());

-- Promedio y distribución de estrellas de un disco (lo puede ver cualquiera).
create or replace function public.album_stats(mb text, tk text)
returns json language sql stable security definer set search_path = public as $$
  select json_build_object(
    'n', count(*),
    'avg', round(avg(rating)::numeric, 2),
    'dist', (select json_agg(c order by s) from (
        select s, (select count(*) from public.logs l2
                   where ((mb <> '' and l2.mbid = mb) or (tk <> '' and l2.tkey = tk)) and l2.rating = s) as c
        from unnest(array[0.5,1,1.5,2,2.5,3,3.5,4,4.5,5]::numeric[]) s) d),
    'listeners', (select count(*) from public.logs l3 where ((mb <> '' and l3.mbid = mb) or (tk <> '' and l3.tkey = tk)) and (l3.logged or l3.rating > 0)),
    'reviews', (select count(*) from public.logs l4 where ((mb <> '' and l4.mbid = mb) or (tk <> '' and l4.tkey = tk)) and l4.review <> '')
  )
  from public.logs l
  where ((mb <> '' and l.mbid = mb) or (tk <> '' and l.tkey = tk)) and l.rating > 0;
$$;
grant execute on function public.album_stats(text, text) to anon, authenticated;

-- Discos más escuchados de los últimos días.
create or replace function public.trending(days int default 7, lim int default 20)
returns table (tkey text, mbid text, title text, artist text, img text, year text, album_id text, n bigint, avg numeric)
language sql stable security definer set search_path = public as $$
  select l.tkey, max(l.mbid), max(l.title), max(l.artist), max(l.img), max(l.year), max(l.album_id),
         count(*) as n, round(avg(nullif(l.rating, 0))::numeric, 2) as avg_r
  from public.logs l
  where (l.logged or l.rating > 0) and l.updated_at > now() - make_interval(days => days) and l.tkey <> ''
  group by l.tkey order by 8 desc, 9 desc nulls last limit lim;
$$;
grant execute on function public.trending(int, int) to anon, authenticated;

-- Reseñas con más me gusta de los últimos días.
create or replace function public.popular_reviews(days int default 30, lim int default 20)
returns table (user_id uuid, album_id text, title text, artist text, mbid text, img text, rating numeric, review text, updated_at timestamptz, likes bigint, comments bigint)
language sql stable security definer set search_path = public as $$
  select l.user_id, l.album_id, l.title, l.artist, l.mbid, l.img, l.rating, l.review, l.updated_at,
    (select count(*) from public.likes k where k.owner = l.user_id and k.album_id = l.album_id) as likes,
    (select count(*) from public.comments c where c.owner = l.user_id and c.album_id = l.album_id) as comments
  from public.logs l
  where l.review <> '' and l.updated_at > now() - make_interval(days => days)
  order by 10 desc, 11 desc, 9 desc limit lim;
$$;
revoke execute on function public.popular_reviews(int, int) from anon, public;
grant execute on function public.popular_reviews(int, int) to authenticated;

-- ===== Parte 3: avisos al celular =====
-- Tabla push_subs (RLS: cada uno sus suscripciones), secretos en Vault
-- (audita_vapid_public, audita_vapid_private, audita_hook_secret; los valores NO van en el repo),
-- función push_config() solo para service_role, disparador notify_push() con pg_net
-- sobre comments y likes, y la Edge Function supabase/functions/notify (verify_jwt = false).
-- Aplicado por MCP como migración "audita_push" el 17 dic 2026.

-- ===== Parte 4 (17 dic 2026, auditoría P0). Aplicado por MCP como migración "audita_p0". =====
-- * trigger logs_touch: updated_at lo pone la base (no el reloj del celular)
-- * blocks (bloqueos) + políticas restrictivas: si te bloquearon, no podés comentar ni dar me gusta
-- * reports (denuncias, solo inserción; se revisan desde el panel)
-- * delete_my_account(): borra auth.users del usuario actual; el resto cae en cascada
-- * push_log: agrupa avisos (Edge Function notify: 1 de me gusta cada 15 min, 1 de comentarios cada 3 min)
-- * profiles_photo_ok: la foto tiene que ser data:image/… y de hasta 400 KB
-- * album_stats_many(tks text[]): promedio de varios discos (pestaña Nuevos)
-- * Edge Function itunes (verify_jwt false): proxy del catálogo de Apple, reemplaza al JSONP

-- ===== Parte 5 (17 dic 2026, pestaña Nuevos). Migraciones audita_releases, audita_releases_decay, audita_cron, audita_grants. =====
-- * releases: lanzamientos (rankings de Apple Music AR/US/MX/ES + Wikidata), lectura pública
-- * new_releases(days, lim): lanzamientos + promedio, reseñas, amigos que lo escucharon y reseña destacada
-- * releases_decay(): baja el peso de lo que salió de los rankings (solo service_role)
-- * call_fn(fn): llama una Edge Function con la clave de Vault (solo postgres / pg_cron)
-- * pg_cron: 'audita-releases' (06:15, 14:15, 22:15 UTC) → releases-sync; 'audita-digest' (viernes 13:00 UTC) → digest
-- * GRANTS explícitos: este proyecto no da permisos automáticos a tablas nuevas. Cada tabla nueva necesita su grant.

-- ============================================================
-- Parte 6 (P1, 17 dic 2026): ver supabase/p1.sql
-- privacidad (profiles.private + can_see), feed RPC, vistas materializadas
-- trend_mv/popular_mv + refresh_social, suggest_users, listas, album_cache,
-- daily_picks, artist_follows + radar (Edge Function radar, cron horario).
-- Recordatorio: cada tabla nueva necesita GRANT explícito.
-- ============================================================

-- ============================================================
-- Parte 7 (P2, 17 dic 2026): ver supabase/p2.sql
-- profiles.zones, akey(), show_alerts (la llena una tarea semanal de Claude con búsqueda web),
-- my_show_alerts(). La función radar avisa por push los shows nuevos a quien sigue al artista en esa zona.
-- Re-escuchas (plays) y colección física (own) viajan dentro de logs.data, sin columnas nuevas.
-- ============================================================
