# Contexto del Proyecto — `porfolio`

> Documento de contexto para retomar el desarrollo. Última actualización: 2026-08-25.

## 1. Visión general

Portafolio personal de **Emilio Marchi** ("emi.dev" — Dev · IA · OVNI Studio, Santa Fe, Argentina) con blog/vlog integrado y panel de administración (CMS).

**Stack:**
- **Next.js 16.3.3** (App Router, Turbopack) — ⚠️ ver nota en AGENTS.md: leer `node_modules/next/dist/docs/` antes de escribir código (breaking changes vs versiones conocidas).
- **React 19.2.8 + TypeScript 5**
- **Tailwind CSS 4** (vía PostCSS) + **Framer Motion 13** + **lucide-react**
- **Supabase**: PostgreSQL (+ RLS), Auth email/password
- **Cloudflare R2**: almacenamiento de imágenes/CV vía API S3 (`@aws-sdk/client-s3`, presigned URLs)

## 2. Estructura del código

```
src/
├── middleware.ts                      # Protección de /admin (delega en updateSession)
├── lib/
│   ├── supabase.ts                    # Cliente Supabase singleton (anon, para Server Components públicos)
│   └── r2.ts                          # S3Client configurado para Cloudflare R2
├── utils/supabase/
│   ├── client.ts                      # Cliente browser (@supabase/ssr)
│   ├── server.ts                      # Cliente server (cookies de next/headers)
│   └── middleware.ts                  # updateSession(): refresca sesión + guard de /admin
├── app/
│   ├── layout.tsx                     # Root layout: fuentes Geist, metadata/SEO, script anti-flash tema
│   ├── page.tsx                       # Home: Server Component, fetch projects (ISR 60s) → PortfolioSPA
│   ├── login/
│   │   ├── page.tsx                   # Formulario login admin
│   │   └── actions.ts                 # Server Actions: login() y logout()
│   ├── admin/
│   │   ├── page.tsx                   # Dashboard CMS SPA: tabs Proyectos/Blog + gestión CV
│   │   ├── proyectos/nuevo/page.tsx
│   │   ├── blog/nuevo/page.tsx
│   │   └── blog/editar/[id]/page.tsx
│   ├── blog/
│   │   ├── page.tsx                   # Listado público posts publicados (ISR 60s)
│   │   └── [slug]/page.tsx            # Detalle post + renderizador Markdown propio
│   └── api/
│       ├── test-connection/route.ts   # GET: test conectividad Supabase + R2
│       └── admin/upload-url/route.ts  # POST: presigned URL subida a R2 (protegido por sesión)
└── components/
    ├── PortfolioSPA.tsx               # Shell SPA home: nav lateral por secciones + toggle dark/light (localStorage)
    ├── Navbar.tsx                     # Navbar usada por /blog (estilo antiguo zinc/emerald)
    ├── Hero.tsx / Experience.tsx / Contact.tsx / Skills.tsx / ProjectGrid.tsx /
    │   SocialIcons.tsx                # Componentes "primera generación" (parcialmente obsoletos)
    ├── CommandPalette.tsx             # Ctrl+K implementado pero SIN integrar
    └── sections/                      # Secciones actuales de la SPA:
        ├── HomeSection.tsx            #   Inicio + destacados (featured, top 3)
        ├── HeroSection.tsx / ProjectsSection.tsx (filtro por tech) / SkillsSection.tsx
        ├── ExperienceSection.tsx / BlogSection.tsx (fetch cliente) / ContactSection.tsx
```

Otros archivos raíz: `plan-base.md` (plan de fases), `supabase-schema.sql` (DDL), `log.md` (registro de problemas), `cv.md`/`cv.pdf`, `.env.local.example`.

## 3. Variables de entorno

Definidas en `.env.local` (ver nombres en `.env.local.example`):
- Supabase: `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY`
- Cloudflare R2: `R2_ENDPOINT`, `R2_ACCESS_KEY_ID`, `R2_SECRET_ACCESS_KEY`, `R2_BUCKET_NAME`, `NEXT_PUBLIC_R2_PUBLIC_URL`

⚠️ Pendiente: `.env.local.example` contiene valores que parecen credenciales reales → reemplazar por placeholders y rotar claves antes de compartir/desplegar.

## 4. Autenticación

1. `/login` → Server Action `login()` (`src/app/login/actions.ts`) con `signInWithPassword`. Error → `/login?error=Invalid credentials`; éxito → `/admin`.
2. Middleware bloquea `/admin*` sin sesión (redirect a `/login`). `logout()` es Server Action.
3. Autorización a nivel DB vía RLS: escrituras solo para `auth.role() = 'authenticated'`.
4. Subidas de archivos: el dashboard pide presigned URL a `/api/admin/upload-url` (valida sesión server-side) y luego hace `PUT` directo a R2; se guarda la URL pública en BD.

## 5. Modelo de datos (`supabase-schema.sql`)

| Tabla | Columnas clave | RLS |
|---|---|---|
| `profiles` | `id` (= auth.users), `name`, `title`, `bio`, `avatar_url`, `cv_url` | SELECT público; UPDATE solo dueño |
| `projects` | `title`, `description`, `content` (MD), `thumbnail_url`, `demo_url`, `github_url`, `technologies text[]`, `featured` | SELECT público; escritura autenticados |
| `vlog_posts` | `title`, `slug` (unique), `excerpt`, `content` (MD), `cover_image_url`, `published` | SELECT público si published |
| `skills` | `name`, `category`, `icon_name`, `proficiency` (1–100) | SELECT público; CRUD autenticados |

PKs UUID con `gen_random_uuid()`; extensión `uuid-ossp`.

## 6. Estado actual

### Implementado ✅
- Schema SQL completo con RLS; buckets/config R2; endpoint `/api/test-connection`.
- Auth email/password, ruta protegida `/admin`, middleware de sesión.
- Dashboard CMS: CRUD completo de proyectos y posts (slug autogenerado, borrador/publicado, destacados), subida de imágenes y CV PDF a R2 con URL pública en BD.
- Frontend: SPA de portafolio con secciones (home/proyectos/habilidades/experiencia/blog/contacto), tema dark/light, `/blog` y `/blog/[slug]` con ISR y renderizador Markdown propio, SEO base + OG básico.

### Pendiente ⏳ (según plan-base.md)
- **Fase 3 restante:** detalle de proyecto con carrusel de imágenes/video; paginación/búsqueda en blog; syntax highlighting de bloques de código; Test 3 responsive/accesibilidad.
- **Fase 4:** integrar CommandPalette (Ctrl+K); backend real para formulario de contacto; OG images dinámicas.
- **Fase 5:** auditoría Lighthouse, optimización imágenes, robustecer RLS (restringir escritura a un único admin, no cualquier `authenticated`).
- **Fase 6:** deploy (Vercel/Netlify), dominio, analytics, pruebas E2E.

### Deuda técnica / observaciones
- Coexisten dos generaciones de UI: componentes antiguos (`Hero.tsx`, `Navbar.tsx`, etc.) vs `sections/*` actuales con variables CSS de tema. `/blog` aún usa estilo antiguo.
- Duplicación: formularios como rutas dedicadas Y embebidos en `admin/page.tsx`; falta ruta `/admin/proyectos/editar/[id]`; `renderMarkdown()` duplicado en `blog/[slug]/page.tsx` y `BlogSection.tsx`.
- Sección Skills es estática (no consulta tabla `skills`); `profiles` sin UI de edición (solo se gestiona `cv_url`).
- `log.md`: hydration mismatch en home causado por la extensión Dark Reader del navegador (falso positivo, no bug del código).

## 7. Comandos

```bash
npm run dev      # dev server (Turbopack)
npm run build    # build producción
npm run lint     # ESLint
```
