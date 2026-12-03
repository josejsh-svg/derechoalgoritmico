-- ============================================================
-- Derecho Algorítmico · Base de datos (Supabase, plan gratuito)
-- Cómo usarlo: Supabase > SQL Editor > New query > pegar todo > Run
-- ============================================================

-- 1) Tabla única de contenidos: novedades, publicaciones del autor y recursos
create table if not exists public.posts (
  id          uuid primary key default gen_random_uuid(),
  slug        text unique not null,              -- parte de la URL: articulo.html?slug=mi-post
  titulo      text not null,
  resumen     text,
  cuerpo      text,                              -- contenido (HTML o Markdown)
  tipo        text not null default 'novedad'
              check (tipo in ('novedad','publicacion','recurso')),
  eje         text,                              -- línea de investigación (etiqueta libre)
  imagen      text,                              -- URL de la imagen de portada
  enlace      text,                              -- PDF, DOI o fuente externa (opcional)
  borrador    boolean not null default true,     -- true = no se ve en la web
  publicado_en timestamptz not null default now(), -- fecha de salida (se puede programar)
  creado_en   timestamptz not null default now()
);

create index if not exists posts_publicado_idx on public.posts (publicado_en desc);

-- 2) Seguridad (RLS): el público solo LEE lo publicado y ya "vencido" en fecha.
alter table public.posts enable row level security;

drop policy if exists "lectura publica" on public.posts;
create policy "lectura publica" on public.posts
  for select to anon
  using (borrador = false and publicado_en <= now());

-- El autor (usuario con sesión iniciada) puede hacerlo todo.
drop policy if exists "autor gestiona" on public.posts;
create policy "autor gestiona" on public.posts
  for all to authenticated
  using (true) with check (true);

-- 2b) Permisos de tabla (sin ellos, RLS ni siquiera llega a evaluarse)
grant usage on schema public to anon, authenticated;
grant select on public.posts to anon;
grant select, insert, update, delete on public.posts to authenticated;

-- 3) Imágenes: bucket público de lectura, escritura solo con sesión
insert into storage.buckets (id, name, public)
values ('imagenes', 'imagenes', true)
on conflict (id) do nothing;

drop policy if exists "imagenes lectura" on storage.objects;
-- Las imágenes se sirven por su URL pública; nadie anónimo puede listar el bucket
create policy "imagenes lectura" on storage.objects
  for select to authenticated using (bucket_id = 'imagenes');

drop policy if exists "imagenes autor" on storage.objects;
create policy "imagenes autor" on storage.objects
  for all to authenticated
  using (bucket_id = 'imagenes') with check (bucket_id = 'imagenes');
