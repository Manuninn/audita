-- Audita · P2 (17 dic 2026): zonas en el perfil y shows anunciados para artistas seguidos.
alter table public.profiles add column if not exists zones text[] not null default '{caba,sur}';

create or replace function public.akey(x text) returns text language sql immutable set search_path='' as $$
  select regexp_replace(lower(translate(coalesce(x,''),'áàäâãéèëêíìïîóòöôõúùüûñçÁÀÄÂÃÉÈËÊÍÌÏÎÓÒÖÔÕÚÙÜÛÑÇ','aaaaaeeeeiiiiooooouuuuncAAAAAEEEEIIIIOOOOOUUUUNC')),'[^a-z0-9]','','g') $$;

create table if not exists public.show_alerts(
  id uuid primary key default gen_random_uuid(),
  artist text not null, artist_key text generated always as (public.akey(artist)) stored,
  date date not null, venue text not null default '', city text not null default '', zone text not null default '',
  url text not null default '', src text not null default 'claude', pushed boolean not null default false, created_at timestamptz not null default now(),
  unique(artist_key, date, venue));
create index if not exists show_alerts_k on public.show_alerts(artist_key, date);
alter table public.show_alerts enable row level security;
create policy "ver shows anunciados" on public.show_alerts for select to authenticated using (true);
grant select on public.show_alerts to authenticated;
grant all on public.show_alerts to service_role;

create or replace function public.my_show_alerts()
returns table(id uuid, artist text, date date, venue text, city text, zone text, url text)
language sql stable security definer set search_path='' as $$
  select s.id, s.artist, s.date, s.venue, s.city, s.zone, s.url from public.show_alerts s
  where s.date >= current_date
    and exists (select 1 from public.artist_follows f where f.user_id = auth.uid() and public.akey(f.name) = s.artist_key)
    and (s.zone = '' or s.zone = any(coalesce((select p.zones from public.profiles p where p.id = auth.uid()), '{}')))
  order by s.date limit 60 $$;
revoke execute on function public.my_show_alerts() from public, anon;
grant execute on function public.my_show_alerts() to authenticated;
