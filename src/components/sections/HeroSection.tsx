'use client';

import { MapPin, Mail, Download, Layers, Cpu, Code2 } from 'lucide-react';

export default function HeroSection() {
  return (
    <div className="space-y-12">
      {/* Perfil */}
      <section className="space-y-6">
        <div className="space-y-1">
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-text-primary">
            Emilio Marchi
          </h1>
          <p className="text-sm font-medium text-accent tracking-wide">
            Desarrollador · Prototipado en IA
          </p>
        </div>

        <p className="text-text-secondary text-sm sm:text-[15px] leading-relaxed max-w-2xl">
          Desarrollador enfocado en diseñar e implementar soluciones digitales con impacto real.
          Concibo a la tecnología como un puente para la soberanía, la autonomía y la protección
          de la información.
        </p>

        <div className="flex flex-wrap items-center gap-4 text-[13px] text-text-tertiary">
          <span className="inline-flex items-center gap-1.5">
            <MapPin className="w-3.5 h-3.5 text-accent-beige" />
            Santa Fe, Argentina
          </span>
          <a href="mailto:emiliomarchi.dev@gmail.com" className="inline-flex items-center gap-1.5 hover:text-accent transition">
            <Mail className="w-3.5 h-3.5 text-accent-blue" />
            emiliomarchi.dev@gmail.com
          </a>
        </div>

        <div className="flex items-center gap-3 pt-1">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-accent-subtle text-accent text-[11px] font-semibold">
            <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
            Disponible para proyectos
          </span>
          <a
            href="/api/cv"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-border text-text-tertiary text-[11px] font-medium hover:text-text-primary hover:border-border-hover transition"
          >
            <Download className="w-3 h-3" />
            Descargar CV
          </a>
        </div>
      </section>

      {/* Separador */}
      <hr className="border-border" />

      {/* OVNI Studio */}
      <section className="space-y-6">
        <div className="space-y-2">
          <span className="text-[10px] uppercase font-bold tracking-[0.15em] text-accent-beige">
            Proyecto Personal / Laboratorio
          </span>
          <h2 className="text-2xl font-bold text-text-primary tracking-tight">
            OVNI Studio
          </h2>
          <p className="text-text-secondary text-sm leading-relaxed max-w-2xl">
            Laboratorio de Investigación y Prototipado Técnico enfocado en el desarrollo de
            arquitecturas de IA locales y diseño de software soberano.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="p-5 rounded-2xl bg-bg-card border border-border space-y-3 hover:border-border-hover transition duration-300" style={{ boxShadow: 'var(--shadow)' }}>
            <div className="flex items-center gap-2.5">
              <div className="p-1.5 rounded-lg bg-accent-subtle">
                <Layers className="w-4 h-4 text-accent" />
              </div>
              <h4 className="text-xs font-bold text-text-primary">RAG & Búsqueda Semántica</h4>
            </div>
            <p className="text-[12px] text-text-tertiary leading-relaxed">
              Flujos de recuperación sobre bases vectoriales con gestión dinámica de contexto.
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-bg-card border border-border space-y-3 hover:border-border-hover transition duration-300" style={{ boxShadow: 'var(--shadow)' }}>
            <div className="flex items-center gap-2.5">
              <div className="p-1.5 rounded-lg bg-accent-blue-subtle">
                <Cpu className="w-4 h-4 text-accent-blue" />
              </div>
              <h4 className="text-xs font-bold text-text-primary">Agentes de IA</h4>
            </div>
            <p className="text-[12px] text-text-tertiary leading-relaxed">
              Asistentes autónomos y sistemas en tiempo real para optimización de procesos.
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-bg-card border border-border space-y-3 hover:border-border-hover transition duration-300" style={{ boxShadow: 'var(--shadow)' }}>
            <div className="flex items-center gap-2.5">
              <div className="p-1.5 rounded-lg bg-accent-subtle">
                <Code2 className="w-4 h-4 text-accent-beige" />
              </div>
              <h4 className="text-xs font-bold text-text-primary">Prototipado Operativo</h4>
            </div>
            <p className="text-[12px] text-text-tertiary leading-relaxed">
              Paneles de control y apps web con integración de LLMs e infra cloud.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
