-- Migración: galería de imágenes por proyecto
-- Ejecutar en el SQL Editor de Supabase.

alter table public.projects
  add column if not exists images text[] default '{}'::text[] not null;

comment on column public.projects.images is 'Galería de imágenes del proyecto (URLs públicas de R2)';
