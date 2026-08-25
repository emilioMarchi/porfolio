'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink } from 'lucide-react';
import { GithubIcon } from '@/components/SocialIcons';

interface Project {
  id: string;
  title: string;
  description: string;
  thumbnail_url: string;
  demo_url: string;
  github_url: string;
  technologies: string[];
}

interface ProjectGridProps {
  initialProjects: Project[];
}

export default function ProjectGrid({ initialProjects }: ProjectGridProps) {
  const [filter, setFilter] = useState('Todos');

  // Obtener todas las tecnologías únicas para los botones de filtro
  const allTechs = ['Todos', ...Array.from(new Set(initialProjects.flatMap((p) => p.technologies)))];

  const filteredProjects =
    filter === 'Todos'
      ? initialProjects
      : initialProjects.filter((p) => p.technologies.includes(filter));

  return (
    <section id="proyectos" className="py-20 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
      <div className="text-center md:text-left space-y-2">
        <h2 className="text-3xl font-bold tracking-tight">Proyectos Destacados</h2>
        <p className="text-zinc-400 text-sm max-w-lg">
          Una selección de trabajos recientes. Cada proyecto incluye una demostración interactiva en producción.
        </p>
      </div>

      {/* Botones de Filtro */}
      <div className="flex flex-wrap gap-2 justify-center md:justify-start">
        {allTechs.map((tech) => (
          <button
            key={tech}
            onClick={() => setFilter(tech)}
            className={`px-4 py-1.5 rounded-lg text-xs font-semibold border transition cursor-pointer ${
              filter === tech
                ? 'bg-emerald-500 border-emerald-500 text-zinc-950'
                : 'bg-zinc-900 border-zinc-800 text-zinc-400 hover:text-zinc-200'
            }`}
          >
            {tech}
          </button>
        ))}
      </div>

      {/* Grilla de Tarjetas */}
      <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <AnimatePresence mode="popLayout">
          {filteredProjects.map((project) => (
            <motion.div
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.3 }}
              key={project.id}
              className="group rounded-2xl bg-zinc-900 border border-zinc-800 overflow-hidden hover:border-zinc-700 transition duration-300 flex flex-col justify-between"
            >
              <div>
                {/* Contenedor de Imagen de Portada */}
                <div className="relative aspect-video bg-zinc-950 overflow-hidden">
                  {project.thumbnail_url ? (
                    <img
                      src={project.thumbnail_url}
                      alt={project.title}
                      className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-500"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-zinc-650 bg-zinc-950 font-mono text-xs">
                      [Sin Imagen]
                    </div>
                  )}
                </div>

                {/* Detalles */}
                <div className="p-5 space-y-3">
                  <h3 className="text-lg font-bold group-hover:text-emerald-400 transition">
                    {project.title}
                  </h3>
                  <p className="text-zinc-400 text-xs line-clamp-3 leading-relaxed">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-1.5 pt-2">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-0.5 rounded text-[10px] bg-zinc-950 text-emerald-400 border border-zinc-850"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Botones de acción */}
              <div className="p-5 pt-0 border-t border-zinc-850 mt-4 flex items-center justify-between gap-4">
                {project.demo_url ? (
                  <a
                    href={project.demo_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 text-xs font-bold text-emerald-400 hover:text-emerald-350 transition"
                  >
                    Demo en vivo <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                ) : (
                  <span className="text-zinc-600 text-xs">No demo disponible</span>
                )}

                {project.github_url && (
                  <a
                    href={project.github_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1 text-xs text-zinc-400 hover:text-zinc-200 transition"
                  >
                    <GithubIcon className="w-3.5 h-3.5" /> Código
                  </a>
                )}
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {filteredProjects.length === 0 && (
        <div className="text-center py-20 text-zinc-500 text-sm">
          No se encontraron proyectos con la tecnología seleccionada.
        </div>
      )}
    </section>
  );
}
