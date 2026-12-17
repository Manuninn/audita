-- Audita · P1 (17 dic 2026): privacidad, feed en el servidor, tendencias precalculadas, listas, caché de fichas, efemérides compartidas, radar.
-- Sin cuenta no se leen diarios, comentarios, me gusta ni seguidos
revoke select on public.logs, public.comments, public.likes, public.follows from anon;

alter table public.profiles add column if not exists private boolean not null default false;

create or replace function public.can_see(u uuid) returns boolean language sql stable security definer set search_path='' as $$
  select u = auth.uid() or (
    not exists (select 1 from public.blocks b where (b.blocker = u and b.blocked = auth.uid()) or (b.blocker = auth.uid() and b.blocked = u))
    and (not coalesce((select p.private from public.profiles p where p.id = u), false)
         or (exists (select 1 from public.follows f where f.follower = auth.uid() and f.followee = u)
             and exists (select 1 from public.follows f where f.follower = u and f.followee = auth.uid()))))
$$;
revoke execute on function public.can_see(uuid) from public, anon;
grant execute on function public.can_see(uuid) to authenticated;

drop policy if exists "ver diarios" on public.logs;
create policy "ver diarios" on public.logs for select to authenticated
  using (user_id = (select auth.uid()) or ((logged or rating > 0 or review <> '') and public.can_see(user_id)));
drop policy if exists "ver comentarios" on public.comments;
create policy "ver comentarios" on public.comments for select to authenticated using (public.can_see(owner) and public.can_see(user_id));
drop policy if exists "ver me gusta" on public.likes;
create policy "ver me gusta" on public.likes for select to authenticated using (true);
drop policy if exists "ver seguidos" on public.follows;
create policy "ver seguidos" on public.follows for select to authenticated using (true);
drop policy if exists "comentar solo lo que podés ver" on public.comments;
create policy "comentar solo lo que podés ver" on public.comments as restrictive for insert to authenticated with check (public.can_see(owner));

create or replace function public.feed(before timestamptz default null, lim int default 30)
returns table(user_id uuid, album_id text, title text, artist text, mbid text, img text, rating numeric, review text, listened text,
  fav boolean, logged boolean, updated_at timestamptz, nc bigint, nl bigint, liked boolean)
language sql stable security definer set search_path='' as $$
  select l.user_id, l.album_id, l.title, l.artist, l.mbid, l.img, l.rating, l.review, l.listened::text, l.fav, l.logged, l.updated_at,
    (select count(*) from public.comments c where c.owner=l.user_id and c.album_id=l.album_id),
    (select count(*) from public.likes k where k.owner=l.user_id and k.album_id=l.album_id),
    exists (select 1 from public.likes k where k.owner=l.user_id and k.album_id=l.album_id and k.user_id=auth.uid())
  from public.logs l
  join public.follows f on f.followee = l.user_id and f.follower = auth.uid()
  where (l.logged or l.rating > 0) and public.can_see(l.user_id) and (before is null or l.updated_at < before)
  order by l.updated_at desc limit least(lim, 60)
$$;
revoke execute on function public.feed(timestamptz,int) from public, anon;
grant execute on function public.feed(timestamptz,int) to authenticated;

create materialized view if not exists public.trend_mv as
  select d.days, l.tkey, max(l.mbid) mbid, max(l.title) title, max(l.artist) artist, max(l.img) img, max(l.year) "year", max(l.album_id) album_id,
    count(*) n, round(avg(nullif(l.rating,0))::numeric,2) avg
  from (values (7),(30)) d(days) join public.logs l on (l.logged or l.rating>0) and l.updated_at > now() - make_interval(days => d.days) and l.tkey <> ''
  group by d.days, l.tkey;
create unique index if not exists trend_mv_k on public.trend_mv(days, tkey);
create materialized view if not exists public.popular_mv as
  select l.user_id, l.album_id, l.title, l.artist, l.mbid, l.img, l.rating, l.review, l.updated_at,
    (select count(*) from public.likes k where k.owner=l.user_id and k.album_id=l.album_id) likes,
    (select count(*) from public.comments c where c.owner=l.user_id and c.album_id=l.album_id) comments
  from public.logs l where l.review <> '' and l.updated_at > now() - interval '30 days';
create unique index if not exists popular_mv_k on public.popular_mv(user_id, album_id);
revoke all on public.trend_mv, public.popular_mv from anon, authenticated;
grant select on public.trend_mv, public.popular_mv to service_role;

create or replace function public.trending(days integer default 7, lim integer default 20)
returns table(tkey text, mbid text, title text, artist text, img text, year text, album_id text, n bigint, avg numeric)
language sql stable security definer set search_path='' as $$
  select t.tkey, t.mbid, t.title, t.artist, t.img, t."year", t.album_id, t.n, t.avg from public.trend_mv t
  where t.days = case when days <= 7 then 7 else 30 end order by t.n desc, t.avg desc nulls last limit lim
$$;
create or replace function public.popular_reviews(days integer default 30, lim integer default 20)
returns table(user_id uuid, album_id text, title text, artist text, mbid text, img text, rating numeric, review text, updated_at timestamptz, likes bigint, comments bigint)
language sql stable security definer set search_path='' as $$
  select p.user_id, p.album_id, p.title, p.artist, p.mbid, p.img, p.rating, p.review, p.updated_at, p.likes, p.comments
  from public.popular_mv p where p.updated_at > now() - make_interval(days => days) and public.can_see(p.user_id)
  order by p.likes desc, p.comments desc, p.updated_at desc limit lim
$$;
create or replace function public.refresh_social() returns void language sql security definer set search_path='' as $$
  refresh materialized view concurrently public.trend_mv; refresh materialized view concurrently public.popular_mv; $$;
revoke execute on function public.refresh_social() from public, anon, authenticated;

-- gente para seguir: los más activos del último mes que todavía no seguís
create or replace function public.suggest_users(lim int default 8)
returns table(id uuid, username text, name text, photo text, n bigint)
language sql stable security definer set search_path='' as $$
  select p.id, p.username, p.name, p.photo, count(l.*) n from public.profiles p
  join public.logs l on l.user_id = p.id and (l.logged or l.rating > 0) and l.updated_at > now() - interval '30 days'
  where p.id <> auth.uid() and not p.private and public.can_see(p.id)
    and not exists (select 1 from public.follows f where f.follower = auth.uid() and f.followee = p.id)
  group by p.id order by n desc limit least(lim, 20)
$$;
revoke execute on function public.suggest_users(int) from public, anon;
grant execute on function public.suggest_users(int) to authenticated;

-- listas
create table if not exists public.lists(
  id uuid primary key, user_id uuid not null references public.profiles(id) on delete cascade,
  title text not null check (char_length(title) <= 80), description text not null default '' check (char_length(description) <= 400),
  items jsonb not null default '[]' check (jsonb_typeof(items) = 'array' and jsonb_array_length(items) <= 300),
  public boolean not null default true, updated_at timestamptz not null default now());
alter table public.lists enable row level security;
create policy "ver listas" on public.lists for select to authenticated using (user_id = (select auth.uid()) or (public and public.can_see(user_id)));
create policy "mis listas" on public.lists for all to authenticated using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));
create index if not exists lists_user on public.lists(user_id);
grant select, insert, update, delete on public.lists to authenticated;

-- fichas de discos compartidas (las llena el primero que abre el disco)
create table if not exists public.album_cache(mbid text primary key, data jsonb not null, updated_at timestamptz not null default now());
alter table public.album_cache enable row level security;
create policy "ver fichas" on public.album_cache for select to anon, authenticated using (true);
create policy "guardar fichas" on public.album_cache for insert to authenticated with check (pg_column_size(data) < 200000);
create policy "actualizar fichas" on public.album_cache for update to authenticated using (true) with check (pg_column_size(data) < 200000);
grant select on public.album_cache to anon, authenticated;
grant insert, update on public.album_cache to authenticated;

-- efemérides del día compartidas
create table if not exists public.daily_picks(day date not null, lang text not null, items jsonb not null, updated_at timestamptz not null default now(), primary key(day, lang));
alter table public.daily_picks enable row level security;
create policy "ver efemérides" on public.daily_picks for select to anon, authenticated using (true);
create policy "guardar efemérides" on public.daily_picks for insert to authenticated with check (pg_column_size(items) < 100000);
create policy "actualizar efemérides" on public.daily_picks for update to authenticated using (true) with check (pg_column_size(items) < 100000);
grant select on public.daily_picks to anon, authenticated;
grant insert, update on public.daily_picks to authenticated;

-- radar de lanzamientos
create table if not exists public.artist_follows(user_id uuid not null references public.profiles(id) on delete cascade, mbid text not null, name text not null, created_at timestamptz default now(), primary key(user_id, mbid));
alter table public.artist_follows enable row level security;
create policy "mis artistas" on public.artist_follows for all to authenticated using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));
grant select, insert, update, delete on public.artist_follows to authenticated;
create table if not exists public.radar_artists(key text primary key, name text not null, itid text, checked_at timestamptz);
create table if not exists public.radar_sent(key text not null, collection_id text not null, sent_at timestamptz default now(), primary key(key, collection_id));
alter table public.radar_artists enable row level security;
alter table public.radar_sent enable row level security;

grant all on all tables in schema public to service_role;

select cron.schedule('audita-social', '*/15 * * * *', $$select public.refresh_social()$$);
select cron.schedule('audita-radar', '40 * * * *', $$select public.call_fn('radar')$$);
