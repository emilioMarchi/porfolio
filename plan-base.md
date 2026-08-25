# Plan de Proyecto: Portafolio Web con Vlog

Este plan detalla el desarrollo de un portafolio web interactivo con vlog integrado, optimizado para rendimiento (SEO) y administración eficiente de contenidos.

---

## Stack Tecnológico Seleccionado

*   **Frontend:** Next.js (React) o Astro.
*   **Estilos y UI:** Tailwind CSS + Framer Motion (animaciones sutiles).
*   **Base de Datos y Backend:** Supabase (PostgreSQL, Autenticación y API REST/Realtime).
*   **Almacenamiento Multimedia:**
    *   **Cloudflare R2:** Para imágenes pesadas, demos en video, y archivos grandes (cero costos de salida / egress).
    *   **Supabase Storage:** Para assets de perfil rápidos y documentos dinámicos de tamaño medio.
*   **Gestión de Contenido (Vlog/Proyectos):** CMS ligero integrado o consumo de Markdown hospedado en Supabase/R2.
*   **Despliegue (Hosting):** Vercel o Netlify para el Frontend; Supabase y Cloudflare gestionados en la nube.

---

## Fases y Etapas de Desarrollo

### Fase 1: Cimientos y Configuración Inicial
*   **Etapa 1.1: Repositorio e Inicialización**
    *   Crear repositorio en GitHub.
    *   Inicializar el proyecto Frontend (Astro o Next.js) con TypeScript y Tailwind CSS.
*   **Etapa 1.2: Configuración de Supabase**
    *   Crear proyecto en Supabase.
    *   Diseñar el esquema de base de datos relacional (Tablas: `profiles`, `projects`, `vlog_posts`, `skills`).
    *   Configurar políticas de seguridad de nivel de fila (RLS - Row Level Security).
*   **Etapa 1.3: Configuración de Cloudflare R2**
    *   Crear buckets en Cloudflare R2 para multimedia.
    *   Configurar CORS y las claves de acceso de lectura/escritura (S3 compatible API).
*   **⚠️ Fase Crítica de Pruebas (Test 1):**
    *   **Prueba de Conectividad y Permisos:** Ejecutar scripts de prueba para verificar que la app puede leer/escribir datos en Supabase y subir archivos tanto a Supabase Storage como a Cloudflare R2 únicamente bajo autenticación o con las credenciales correctas.

---

### Fase 2: Autenticación y Panel de Administración (CMS)
*   **Etapa 2.1: Autenticación de Administrador**
    *   Integrar Supabase Auth (JWT) en el proyecto.
    *   Diseñar una ruta protegida `/admin` de acceso exclusivo para el creador del portafolio.
*   **Etapa 2.2: Gestor de Proyectos y Publicaciones**
    *   Crear formularios de administración para insertar/editar/eliminar proyectos y posts de vlog.
    *   Integrar editor Rich Text / Markdown para la creación y formateo cómodo del Vlog.
*   **Etapa 2.3: Gestor de Versiones de CV**
    *   Implementar carga directa de archivo PDF en Supabase Storage que actualice dinámicamente un enlace estático público.
*   **⚠️ Fase Crítica de Pruebas (Test 2):**
    *   **Test de Seguridad y Roles:** Intentar acceder a rutas `/admin` sin sesión iniciada y verificar bloqueo.
    *   **Test de Entrada de Datos:** Validar que la subida de imágenes a R2 mediante el formulario de administración asocie correctamente la URL pública en la base de datos de Supabase.

---

### Fase 3: Desarrollo del Frontend e Interfaz de Usuario
*   **Etapa 3.1: Maquetación Base & Layout**
    *   Diseñar el Header, Footer y layouts principales.
    *   Definir el tema oscuro por defecto con acentos neón discretos.
*   **Etapa 3.2: Hero Section & CV**
    *   Crear sección de presentación interactiva con animaciones sutiles (Framer Motion).
    *   Integrar la línea de tiempo interactiva de experiencia y educación.
*   **Etapa 3.3: Portafolio de Proyectos**
    *   Crear grilla de proyectos con tarjetas dinámicas.
    *   Implementar filtros interactivos por tecnología.
    *   Diseñar páginas de detalle de proyecto con carrusel de imágenes/video.
*   **Etapa 3.4: Sección de Vlog**
    *   Listado de artículos con paginación/búsqueda.
    *   Lector y renderizador de Markdown con soporte para resaltado de código (Syntax Highlighting).
*   **⚠️ Fase Crítica de Pruebas (Test 3):**
    *   **Test de Responsive y Accesibilidad:** Comprobar adaptabilidad en móviles, tablets y monitores grandes. Garantizar contraste y navegación accesible por teclado.

---

### Fase 4: Funcionalidades Avanzadas e Integraciones
*   **Etapa 4.1: Buscador Global (Command Palette)**
    *   Implementar buscador accesible mediante `Ctrl+K` o `Cmd+K` para indexar páginas, posts y proyectos de forma instantánea.
*   **Etapa 4.2: Formulario de Contacto**
    *   Crear formulario de contacto con validaciones en cliente y servidor.
*   **Etapa 4.3: SEO y Meta Tags**
    *   Configurar meta tags dinámicos y generación automática de Open Graph (OG Images) para cada proyecto y post de vlog.
*   **⚠️ Fase Crítica de Pruebas (Test 4):**
    *   **Test de Funcionalidad e Indexabilidad:** Validar el correcto funcionamiento del buscador y usar herramientas de testing SEO (como los validadores de Facebook/Twitter/LinkedIn) para asegurar la carga correcta de las tarjetas de previsualización (OG).

---

### Fase 5: Pruebas de Rendimiento, Optimización y Seguridad
*   **Etapa 5.1: Auditoría de Velocidad**
    *   Optimizar la carga de assets y multimedia (WebP/AVIF para imágenes, compresión de videos en R2).
    *   Pruebas con Lighthouse.
*   **Etapa 5.2: Seguridad de la API**
    *   Revisar y robustecer las políticas RLS en Supabase para evitar accesos de escritura anónimos.
*   **⚠️ Fase Crítica de Pruebas (Test 5):**
    *   **Auditoría Lighthouse:** Lograr puntuaciones superiores a 90 en Performance, Accessibility, Best Practices y SEO.

---

### Fase 6: Despliegue y Lanzamiento
*   **Etapa 6.1: Despliegue de Producción**
    *   Configurar variables de entorno en Vercel/Netlify.
    *   Vincular dominio personalizado y configurar HTTPS.
*   **Etapa 6.2: Analytics e Integración final**
    *   Integrar un sistema de métricas ligero (Plausible o Google Analytics).
    *   Prueba final de extremo a extremo (E2E).