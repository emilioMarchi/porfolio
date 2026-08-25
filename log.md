# Log

## 2026-08-25 — Error al guardar proyecto con galería de imágenes

```
Could not find the 'images' column of 'projects' in the schema cache
```

**Causa:** la tabla `projects` todavía no tiene la columna `images` en Supabase. El código ya la usa (panel admin + front), pero falta aplicar la migración en la base de datos.

**Solución:** ejecutar en el SQL Editor de Supabase:

```sql
alter table public.projects
  add column if not exists images text[] default '{}'::text[] not null;
```

(Es el mismo contenido del archivo `supabase-migration-001-project-images.sql`. Si PostgREST sigue sin reconocer la columna después de ejecutarlo, recargar el schema cache desde Dashboard → Settings → API o esperar unos segundos.)

No hay que cambiar nada más en el código.
