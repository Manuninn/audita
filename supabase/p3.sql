-- P3 (17 dic 2026): recomendaciones "Para vos" a partir de gente con gustos parecidos.
-- Solo agrega una función de lectura. No cambia tablas ni datos.
create or replace function public.for_you(lim integer default 20)
returns table(tkey text, mbid text, title text, artist text, img text, "year" text, album_id text, n bigint, avg numeric)
language sql stable security definer set search_path='' as $$
  with mine as (select l.tkey, l.rating from public.logs l where l.user_id = auth.uid() and l.tkey <> ''),
  liked as (select m.tkey from mine m where m.rating >= 4),
  nb as (
    select l.user_id, count(*) as k from public.logs l join liked m on m.tkey = l.tkey
    where l.user_id <> auth.uid() and l.rating >= 4 and public.can_see(l.user_id)
    group by l.user_id),
  cand as (
    select l.tkey, max(l.mbid) as mbid, max(l.title) as title, max(l.artist) as artist, max(l.img) as img,
           max(l."year") as "year", max(l.album_id) as album_id, count(*) as n, avg(l.rating) as avg,
           sum(nb.k * (l.rating - 3)) as score
    from public.logs l join nb on nb.user_id = l.user_id
    where l.rating >= 4 and l.tkey <> '' and not exists (select 1 from mine m where m.tkey = l.tkey)
    group by l.tkey)
  select c.tkey, c.mbid, c.title, c.artist, c.img, c."year", c.album_id, c.n, round(c.avg, 1)
  from cand c order by c.score desc, c.n desc limit least(greatest(lim, 1), 50)
$$;
revoke execute on function public.for_you(integer) from public, anon;
grant execute on function public.for_you(integer) to authenticated;
