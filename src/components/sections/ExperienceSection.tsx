'use client';

import { Briefcase, Calendar, GraduationCap, Download } from 'lucide-react';

interface TimelineItem {
  type: 'work' | 'education';
  title: string;
  subtitle: string;
  date: string;
  description: string;
}

export default function ExperienceSection() {
  const timeline: TimelineItem[] = [
    {
      type: 'work',
      title: 'Desarrollador / Prototipado en IA',
      subtitle: 'OVNI Studio · Laboratorio de Investigación y Prototipado',
      date: '2025 – Actualidad',
      description:
        'Diseño e integración de flujos RAG y búsqueda semántica sobre bases vectoriales. Desarrollo de agentes autónomos y asistentes en tiempo real. Creación de paneles de control y apps web para testeo técnico continuo.',
    },
    {
      type: 'work',
      title: 'Desarrollador Freelance',
      subtitle: 'Desarrollo Web · Profesional Independiente',
      date: '2022 – Actualidad',
      description:
        'Construcción integral de aplicaciones web (Fullstack). Despliegue en la nube, modelado de bases de datos, desarrollo de APIs REST y consumo de servicios cloud.',
    },
    {
      type: 'education',
      title: 'Taller de IA Local Privada y RAG',
      subtitle: 'UTN (Universidad Tecnológica Nacional)',
      date: 'En curso',
      description:
        'Formación especializada en implementación de LMs locales, procesamiento de contexto privado y tecnologías de búsqueda semántica.',
    },
    {
      type: 'education',
      title: 'Curso de Desarrollo Fullstack',
      subtitle: 'Coderhouse',
      date: '2022',
      description:
        'Maquetación frontend, programación backend, bases de datos y despliegue de aplicaciones en producción.',
    },
    {
      type: 'education',
      title: 'Formación Autodidacta',
      subtitle: 'Arquitectura de software, LMs locales, agentes y automatización',
      date: 'Constante',
      description:
        'Investigación continua sobre pipelines, modelos de IA locales, lógica de agentes y arquitecturas de software robustas.',
    },
  ];

  return (
    <div className="space-y-8">
      <div className="space-y-2">
        <h2 className="text-2xl font-bold tracking-tight text-text-primary">Experiencia & Formación</h2>
        <p className="text-text-secondary text-sm max-w-lg">
          Trayectoria profesional y aprendizaje continuo en desarrollo y tecnología.
        </p>
      </div>

      {/* Timeline */}
      <div className="relative border-l-2 border-border ml-3 space-y-6">
        {timeline.map((item, index) => {
          const Icon = item.type === 'work' ? Briefcase : GraduationCap;
          return (
            <div key={index} className="relative pl-8">
              <span className="absolute -left-[11px] top-1 flex items-center justify-center w-5 h-5 rounded-full bg-bg-card border-2 border-border text-accent">
                <Icon className="w-2.5 h-2.5" />
              </span>

              <div
                className="p-4 rounded-xl bg-bg-card border border-border hover:border-border-hover transition duration-300 space-y-1.5"
                style={{ boxShadow: 'var(--shadow)' }}
              >
                <span className="inline-flex items-center gap-1.5 text-[10px] font-semibold text-text-tertiary">
                  <Calendar className="w-2.5 h-2.5" /> {item.date}
                </span>
                <h3 className="text-sm font-bold text-text-primary">{item.title}</h3>
                <h4 className="text-[11px] text-accent font-medium">{item.subtitle}</h4>
                <p className="text-text-secondary text-[12px] leading-relaxed pt-0.5">{item.description}</p>
              </div>
            </div>
          );
        })}
      </div>

      {/* CV */}
      <div className="pt-4">
        <div
          className="p-5 rounded-2xl bg-bg-card border border-border max-w-sm space-y-3"
          style={{ boxShadow: 'var(--shadow)' }}
        >
          <h3 className="font-bold text-sm text-text-primary">¿Quieres saber más?</h3>
          <p className="text-text-tertiary text-[12px] leading-relaxed">
            Descarga mi CV completo actualizado.
          </p>
          <a
            href="/api/cv"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-[12px] font-semibold bg-accent text-white hover:bg-accent-hover transition"
          >
            <Download className="w-3.5 h-3.5" /> Descargar CV
          </a>
        </div>
      </div>
    </div>
  );
}
