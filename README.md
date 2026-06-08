# Donde Acampar Uy

Web colaborativa para descubrir y compartir lugares **remotos y poco conocidos**
donde tirar la carpa en Uruguay. No son campings con servicios ni rutas tipo
Wikiloc: son spots agrestes marcados como puntos en el mapa. Cada usuario puede
subir lugares con su ubicación, fotos, características, descripción y reseñas.

Stack: **Next.js 14** (App Router, TypeScript) · **Tailwind CSS** ·
**Supabase** (Postgres + Storage) · **Leaflet + OpenStreetMap** · deploy en **Vercel**.
Íconos de [Lucide](https://lucide.dev) traídos con `better-icons` (Iconify).

En el MVP no hay login: cualquiera puede subir y reseñar de forma anónima, y los
lugares se publican al instante.

## Funcionalidades

- Mapa interactivo con todos los lugares (lista + mapa sincronizados)
- Subir un lugar: ubicación por click en el mapa, fotos, características, gratis/pago
- Reseñas con puntaje de 1 a 5 estrellas y promedio por lugar
- Filtros: departamento, gratis/pago, puntaje mínimo, características y "cerca mío"
- Características pensadas para acampe agreste: acceso (auto / a pie), agua cerca,
  fogón, reparo del viento, señal, etc.
- Mobile-first + SEO (metadata por lugar, sitemap, robots)

---

## Puesta en marcha

### 1. Crear el proyecto en Supabase

1. Entrá a [supabase.com](https://supabase.com) y creá un proyecto nuevo (gratis).
2. En el dashboard, abrí **SQL Editor** y pegá/ejecutá el contenido de
   [`supabase/schema.sql`](supabase/schema.sql). Esto crea las tablas, la vista
   de puntajes, las políticas RLS y el bucket público `place-photos`.
3. Andá a **Settings → API** y copiá:
   - `Project URL` → `NEXT_PUBLIC_SUPABASE_URL`
   - `anon public` key → `NEXT_PUBLIC_SUPABASE_ANON_KEY`

### 2. Variables de entorno

```bash
cp .env.local.example .env.local
```

Completá `.env.local` con los valores del paso anterior.

### 3. Instalar y correr

```bash
npm install
npm run dev
```

Abrí <http://localhost:3000>.

---

## Deploy en Vercel

1. Subí el repo a GitHub.
2. En [vercel.com](https://vercel.com) → **New Project** → importá el repo.
3. En **Environment Variables** cargá:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - (opcional) `NEXT_PUBLIC_SITE_URL` con tu dominio final, para el sitemap.
4. Deploy. Vercel detecta Next.js automáticamente.

---

## Estructura

```
app/
  page.tsx                # Home (mapa + lista + filtros)
  lugares/nuevo/page.tsx  # Alta de lugar
  lugares/[id]/page.tsx   # Ficha de detalle + reseñas (SEO)
  sitemap.ts, robots.ts   # SEO
components/               # MapView, FiltersBar, PlaceCard, ReviewForm, etc.
lib/                      # clientes Supabase, tipos, amenities, departamentos
supabase/schema.sql       # esquema de base de datos
```

## Próximas fases (fuera del MVP)

- Login con Supabase Auth (email + Google) y perfiles de usuario
- Favoritos / guardar lugares
- Moderación y reportes con panel de admin
- Rate limiting / captcha (hoy solo hay un honeypot anti-spam)
