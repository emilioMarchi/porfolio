'use client';

import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, ArrowLeft, X, ChevronLeft, ChevronRight, Images } from 'lucide-react';
import { GithubIcon } from '@/components/SocialIcons';
import { renderMarkdown } from '@/lib/markdown';

interface Project {
  id: string;
  title: string;
  description: string;
  content: string;
  thumbnail_url: string;
  demo_url: string;
  github_url: string;
  technologies: string[];
  images: string[];
  featured?: boolean;
}

interface ProjectsSectionProps {
  initialProjects: Project[];
  initialSelected?: Project | null;
}

export default function ProjectsSection({ initialProjects, initialSelected = null }: ProjectsSectionProps) {
  const [filter, setFilter] = useState('Todos');
  const [selectedProject, setSelectedProject] = useState<Project | null>(initialSelected);

  const allTechs = ['Todos', ...Array.from(new Set(initialProjects.flatMap((p) => p.technologies)))];

  const filteredProjects =
    filter === 'Todos'
      ? initialProjects
      : initialProjects.filter((p) => p.technologies.includes(filter));

  // ===== Vista de detalle =====
  if (selectedProject) {
    return <ProjectDetail project={selectedProject} onBack={() => setSelectedProject(null)} />;
  }

  return (
    <div className="space-y-8">
      <div className="space-y-2">
        <h2 className="text-2xl font-bold tracking-tight text-text-primary">Proyectos</h2>
        <p className="text-text-secondary text-sm max-w-lg">
          Una selección de trabajos recientes. Haz clic en un proyecto para ver el detalle completo.
        </p>
      </div>

      {/* Filtros */}
      <div className="flex flex-wrap gap-2">
        {allTechs.map((tech) => (
          <button
            key={tech}
            onClick={() => setFilter(tech)}
            className={`px-3 py-1 rounded-full text-[11px] font-semibold border transition cursor-pointer ${
              filter === tech
                ? 'bg-accent text-white border-accent'
                : 'bg-bg-card border-border text-text-secondary hover:text-text-primary hover:border-border-hover'
            }`}
          >
            {tech}
          </button>
        ))}
      </div>

      {/* Grilla */}
      <motion.div layout className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <AnimatePresence mode="popLayout">
          {filteredProjects.map((project) => (
            <motion.div
              layout
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.25 }}
              key={project.id}
            >
              <button
                onClick={() => setSelectedProject(project)}
                className="w-full text-left group rounded-2xl bg-bg-card border border-border overflow-hidden hover:border-border-hover transition duration-300 flex flex-col cursor-pointer"
                style={{ boxShadow: 'var(--shadow)' }}
              >
                {/* Imagen */}
                <div className="relative aspect-video bg-bg-secondary overflow-hidden">
                  {project.thumbnail_url ? (
                    <img
                      src={project.thumbnail_url}
                      alt={project.title}
                      className="object-cover w-full h-full group-hover:scale-[1.03] transition-transform duration-500"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-text-tertiary font-mono text-xs">
                      [Sin Imagen]
                    </div>
                  )}
                  {project.images?.length > 0 && (
                    <span className="absolute top-3 right-3 inline-flex items-center gap-1 px-2 py-1 rounded-full text-[10px] font-semibold bg-bg-card/90 border border-border text-text-secondary backdrop-blur-sm">
                      <Images className="w-3 h-3" /> {project.images.length}
                    </span>
                  )}
                </div>

                {/* Info */}
                <div className="p-5 space-y-3 flex-grow">
                  <h3 className="text-base font-bold text-text-primary group-hover:text-accent transition">
                    {project.title}
                  </h3>
                  <p className="text-text-secondary text-xs line-clamp-3 leading-relaxed">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-0.5 rounded-full text-[10px] font-medium bg-accent-subtle text-accent border border-transparent"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Acciones */}
                <div className="px-5 pb-4 flex items-center justify-between gap-4 border-t border-border pt-3">
                  {project.demo_url ? (
                    <a
                      href={project.demo_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="flex items-center gap-1.5 text-xs font-semibold text-accent hover:text-accent-hover transition"
                    >
                      Demo en vivo <ExternalLink className="w-3 h-3" />
                    </a>
                  ) : (
                    <span className="text-text-tertiary text-[11px]">Sin demo</span>
                  )}
                  {project.github_url ? (
                    <a
                      href={project.github_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="flex items-center gap-1 text-xs text-text-tertiary hover:text-text-primary transition"
                    >
                      <GithubIcon className="w-3.5 h-3.5" /> Código
                    </a>
                  ) : (
                    <span className="text-[11px] font-medium text-accent group-hover:text-accent-hover transition">
                      Ver detalle →
                    </span>
                  )}
                </div>
              </button>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {filteredProjects.length === 0 && (
        <div className="text-center py-16 text-text-tertiary text-sm">
          No se encontraron proyectos con la tecnología seleccionada.
        </div>
      )}
    </div>
  );
}

// ============ Vista de Detalle del Proyecto ============

const MAX_VISIBLE = 4;

// Patrón de collage: repite ciclo de 6 → grande (2x2), chicas y una ancha (2x1)
function collageSpan(index: number): string {
  const cycle = index % 6;
  if (cycle === 0) return 'col-span-2 row-span-2';
  if (cycle === 3) return 'col-span-2 row-span-1';
  return 'col-span-1 row-span-1';
}

function ProjectDetail({ project, onBack }: { project: Project; onBack: () => void }) {
  const gallery = [project.thumbnail_url, ...(project.images || [])].filter(Boolean);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const renderedContent = renderMarkdown(project.content || '');

  const closeLightbox = useCallback(() => setLightboxIndex(null), []);
  const prevImage = useCallback(
    () => setLightboxIndex((i) => (i === null ? null : (i - 1 + gallery.length) % gallery.length)),
    [gallery.length]
  );
  const nextImage = useCallback(
    () => setLightboxIndex((i) => (i === null ? null : (i + 1) % gallery.length)),
    [gallery.length]
  );

  // Navegación con teclado en el lightbox
  useEffect(() => {
    if (lightboxIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') prevImage();
      if (e.key === 'ArrowRight') nextImage();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [lightboxIndex, closeLightbox, prevImage, nextImage]);

  return (
    <div className="space-y-6">
      <button
        onClick={onBack}
        className="inline-flex items-center gap-1.5 text-[12px] font-semibold text-text-tertiary hover:text-accent transition cursor-pointer"
      >
        <ArrowLeft className="w-3.5 h-3.5" />
        Volver a proyectos
      </button>

      <article className="space-y-6">
        {/* Encabezado */}
        <header className="space-y-4">
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-text-primary leading-tight">
            {project.title}
          </h1>
          {(project.demo_url || project.github_url) && (
            <div className="flex flex-wrap gap-3 pt-1">
              {project.demo_url && (
                <a
                  href={project.demo_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold text-white bg-accent hover:bg-accent-hover transition"
                >
                  Ver Demo <ExternalLink className="w-3.5 h-3.5" />
                </a>
              )}
              {project.github_url && (
                <a
                  href={project.github_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold bg-bg-card border border-border text-text-secondary hover:text-text-primary hover:border-border-hover transition"
                >
                  <GithubIcon className="w-3.5 h-3.5" /> Ver Código
                </a>
              )}
            </div>
          )}
        </header>

        {/* Galería tipo collage (la portada es una imagen más del grid) — máx. 4 visibles */}
        {gallery.length > 0 && (
          <section className="space-y-3">
            <div className="grid grid-cols-2 md:grid-cols-4 auto-rows-[130px] sm:auto-rows-[170px] grid-flow-dense gap-3">
              {gallery.slice(0, MAX_VISIBLE).map((url, index) => {
                const hiddenCount = gallery.length - MAX_VISIBLE;
                const isLast = index === MAX_VISIBLE - 1;
                return (
                  <button
                    key={`${url}-${index}`}
                    onClick={() => setLightboxIndex(index)}
                    className={`group relative rounded-xl overflow-hidden bg-bg-secondary border border-border cursor-pointer ${collageSpan(index)}`}
                  >
                    <img
                      src={url}
                      alt={`${project.title} - imagen ${index + 1}`}
                      loading={index === 0 ? 'eager' : 'lazy'}
                      className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-500"
                    />
                    <span className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors" />
                    {isLast && hiddenCount > 0 && (
                      <span className="absolute inset-0 flex items-center justify-center bg-black/45 backdrop-blur-[1px] transition-colors group-hover:bg-black/55">
                        <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold text-white bg-white/15 border border-white/25">
                          <Images className="w-3 h-3" /> +{hiddenCount}
                        </span>
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </section>
        )}

        {/* Descripción */}
        <p className="text-sm text-text-secondary leading-relaxed border-l-2 border-accent pl-4 py-1">
          {project.description}
        </p>

        {/* Etiquetas */}
        <div className="flex flex-wrap gap-1.5">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="px-2.5 py-1 rounded-full text-[11px] font-medium bg-accent-subtle text-accent"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Desarrollo */}
        {project.content && (
          <section className="space-y-3 pt-2 border-t border-border">
            <h2 className="text-xs font-bold uppercase tracking-wider text-text-tertiary pt-4">
              Sobre el proyecto
            </h2>
            <div className="max-w-none text-sm" dangerouslySetInnerHTML={{ __html: renderedContent }} />
          </section>
        )}
      </article>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxIndex !== null && gallery[lightboxIndex] && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-sm p-4 sm:p-10"
            onClick={closeLightbox}
          >
            <button
              onClick={closeLightbox}
              aria-label="Cerrar"
              className="absolute top-4 right-4 p-2 rounded-xl bg-white/10 text-white hover:bg-white/20 transition cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            {gallery.length > 1 && (
              <>
                <button
                  onClick={(e) => { e.stopPropagation(); prevImage(); }}
                  aria-label="Anterior"
                  className="absolute left-3 sm:left-6 p-2 rounded-xl bg-white/10 text-white hover:bg-white/20 transition cursor-pointer"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  onClick={(e) => { e.stopPropagation(); nextImage(); }}
                  aria-label="Siguiente"
                  className="absolute right-3 sm:right-6 p-2 rounded-xl bg-white/10 text-white hover:bg-white/20 transition cursor-pointer"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </>
            )}

            <motion.figure
              key={lightboxIndex}
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.2 }}
              className="max-w-5xl w-full max-h-full flex flex-col items-center gap-3"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={gallery[lightboxIndex]}
                alt={`${project.title} - imagen ${lightboxIndex + 1}`}
                className="max-h-[80vh] max-w-full object-contain rounded-xl"
              />
              <figcaption className="text-xs text-zinc-400">
                {lightboxIndex + 1} / {gallery.length}
              </figcaption>
            </motion.figure>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
