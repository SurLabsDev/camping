-- ============================================================
-- Donde Acampar Uy — esquema de base de datos (MVP)
-- Correr en el SQL Editor del dashboard de Supabase.
-- ============================================================

-- Extensión para gen_random_uuid()
create extension if not exists "pgcrypto";

-- ------------------------------------------------------------
-- Tablas
-- ------------------------------------------------------------

create table if not exists public.places (
  id           uuid primary key default gen_random_uuid(),
  name         text not null,
  description  text,
  lat          double precision not null,
  lng          double precision not null,
  departamento text not null,
  is_paid      boolean not null default false,
  price        text,
  amenities    text[] not null default '{}',
  created_at   timestamptz not null default now()
);

create table if not exists public.photos (
  id         uuid primary key default gen_random_uuid(),
  place_id   uuid not null references public.places(id) on delete cascade,
  url        text not null,
  created_at timestamptz not null default now()
);

create table if not exists public.reviews (
  id          uuid primary key default gen_random_uuid(),
  place_id    uuid not null references public.places(id) on delete cascade,
  rating      int not null check (rating between 1 and 5),
  comment     text,
  author_name text,
  created_at  timestamptz not null default now()
);

create index if not exists photos_place_id_idx  on public.photos(place_id);
create index if not exists reviews_place_id_idx on public.reviews(place_id);

-- ------------------------------------------------------------
-- Vista: lugares con promedio de puntaje y cantidad de reseñas
-- ------------------------------------------------------------

create or replace view public.places_with_rating as
select
  p.*,
  round(avg(r.rating)::numeric, 1) as avg_rating,
  count(r.id)                      as review_count
from public.places p
left join public.reviews r on r.place_id = p.id
group by p.id;

-- ------------------------------------------------------------
-- Row Level Security
-- MVP anónimo: lectura pública + inserción pública. Sin update/delete.
-- ------------------------------------------------------------

alter table public.places  enable row level security;
alter table public.photos  enable row level security;
alter table public.reviews enable row level security;

-- places
drop policy if exists "places_select_public" on public.places;
create policy "places_select_public" on public.places
  for select using (true);

drop policy if exists "places_insert_public" on public.places;
create policy "places_insert_public" on public.places
  for insert with check (true);

-- photos
drop policy if exists "photos_select_public" on public.photos;
create policy "photos_select_public" on public.photos
  for select using (true);

drop policy if exists "photos_insert_public" on public.photos;
create policy "photos_insert_public" on public.photos
  for insert with check (true);

-- reviews
drop policy if exists "reviews_select_public" on public.reviews;
create policy "reviews_select_public" on public.reviews
  for select using (true);

drop policy if exists "reviews_insert_public" on public.reviews;
create policy "reviews_insert_public" on public.reviews
  for insert with check (true);

-- ------------------------------------------------------------
-- Storage: bucket público para fotos
-- ------------------------------------------------------------

insert into storage.buckets (id, name, public)
values ('place-photos', 'place-photos', true)
on conflict (id) do nothing;

-- Lectura pública del bucket
drop policy if exists "place_photos_select_public" on storage.objects;
create policy "place_photos_select_public" on storage.objects
  for select using (bucket_id = 'place-photos');

-- Subida pública (anónima) al bucket
drop policy if exists "place_photos_insert_public" on storage.objects;
create policy "place_photos_insert_public" on storage.objects
  for insert with check (bucket_id = 'place-photos');
