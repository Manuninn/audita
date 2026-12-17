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
