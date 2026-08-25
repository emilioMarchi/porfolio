-- Habilitar extensiones necesarias (si es requerido)
create extension if not exists "uuid-ossp";

-- 1. Tabla de Perfil (Administrador)
create table public.profiles (
  id uuid references auth.users on delete cascade primary key,
  updated_at timestamp with time zone,
  name text not null,
  title text,
  bio text,
  avatar_url text,
  cv_url text
);

-- Habilitar Row Level Security (RLS) en profiles
alter table public.profiles enable row level security;

-- Políticas para profiles
create policy "Permitir lectura pública de perfiles"
  on public.profiles for select
  using (true);

create policy "Permitir actualización solo al propietario"
  on public.profiles for update
  using (auth.uid() = id);

-- 2. Tabla de Proyectos (Portfolio)
create table public.projects (
  id uuid default gen_random_uuid() primary key,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null,
  title text not null,
  description text not null,
  content text, -- Detalle extenso del proyecto (admite Markdown)
  thumbnail_url text, -- Imagen de portada del proyecto
  demo_url text, -- URL específica del demo en producción (solicitada por el usuario)
  github_url text, -- URL del repositorio
  technologies text[] default '{}'::text[] not null, -- Stack tecnológico utilizado
  images text[] default '{}'::text[] not null, -- Galería de imágenes del proyecto (URLs públicas de R2)
  featured boolean default false not null -- Si se destaca en la home
);

-- Habilitar RLS en projects
alter table public.projects enable row level security;

-- Políticas para projects
create policy "Permitir lectura pública de proyectos"
  on public.projects for select
  using (true);

create policy "Permitir inserción solo a usuarios autenticados"
  on public.projects for insert
  with check (auth.role() = 'authenticated');

create policy "Permitir actualización solo a usuarios autenticados"
  on public.projects for update
  using (auth.role() = 'authenticated');

create policy "Permitir eliminación solo a usuarios autenticados"
  on public.projects for delete
  using (auth.role() = 'authenticated');

-- 3. Tabla de Vlog (Publicaciones)
create table public.vlog_posts (
  id uuid default gen_random_uuid() primary key,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null,
  title text not null,
  slug text unique not null,
  excerpt text,
  content text not null, -- Contenido en Markdown
  cover_image_url text,
  published boolean default false not null
);

-- Habilitar RLS en vlog_posts
alter table public.vlog_posts enable row level security;

-- Políticas para vlog_posts
create policy "Permitir lectura pública de posts publicados"
  on public.vlog_posts for select
  using (published = true or auth.role() = 'authenticated');

create policy "Permitir inserción solo a usuarios autenticados"
  on public.vlog_posts for insert
  with check (auth.role() = 'authenticated');

create policy "Permitir actualización solo a usuarios autenticados"
  on public.vlog_posts for update
  using (auth.role() = 'authenticated');

create policy "Permitir eliminación solo a usuarios autenticados"
  on public.vlog_posts for delete
  using (auth.role() = 'authenticated');

-- 4. Tabla de Habilidades (Skills)
create table public.skills (
  id uuid default gen_random_uuid() primary key,
  name text not null,
  category text not null, -- Ej: 'Frontend', 'Backend', 'Tools', 'Design'
  icon_name text, -- Para renderizar iconos dinámicos
  proficiency integer check (proficiency >= 1 and proficiency <= 100)
);

-- Habilitar RLS en skills
alter table public.skills enable row level security;

-- Políticas para skills
create policy "Permitir lectura pública de skills"
  on public.skills for select
  using (true);

create policy "Permitir gestión completa solo a usuarios autenticados"
  on public.skills for all
  using (auth.role() = 'authenticated');
