'use client';

import { Cpu, Server, Paintbrush, Database } from 'lucide-react';

interface SkillGroup {
  category: string;
  icon: any;
  items: string[];
}

export default function SkillsSection() {
  const skillGroups: SkillGroup[] = [
    {
      category: 'IA & Data',
      icon: Cpu,
      items: ['LMs Locales', 'LLMs', 'RAG (Búsqueda Semántica)', 'Bases Vectoriales', 'Agentes Autónomos', 'Python'],
    },
    {
      category: 'Desarrollo & Backend',
      icon: Server,
      items: ['Node.js', 'Express.js', 'React', 'APIs REST', 'Arquitectura de Software', 'Despliegue Web'],
    },
    {
      category: 'Bases de Datos & Cloud',
      icon: Database,
      items: ['Supabase', 'PostgreSQL', 'Cloudflare R2', 'AWS S3', 'Git / GitHub'],
    },
    {
      category: 'Diseño & Multimedia',
      icon: Paintbrush,
      items: ['Photoshop', 'Illustrator', 'Premiere Pro', 'Diseño UI/UX'],
    },
  ];

  return (
    <div className="space-y-8">
      <div className="space-y-2">
        <h2 className="text-2xl font-bold tracking-tight text-text-primary">Habilidades & Herramientas</h2>
        <p className="text-text-secondary text-sm max-w-lg">
          Tecnologías y herramientas que utilizo para investigar, prototipar y construir.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        {skillGroups.map((group) => {
          const Icon = group.icon;
          return (
            <div
              key={group.category}
              className="p-5 rounded-2xl bg-bg-card border border-border space-y-4 hover:border-border-hover transition duration-300"
              style={{ boxShadow: 'var(--shadow)' }}
            >
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-xl bg-accent-subtle">
                  <Icon className="w-4 h-4 text-accent" />
                </div>
                <h3 className="font-bold text-[13px] text-text-primary">{group.category}</h3>
              </div>
              <ul className="space-y-2">
                {group.items.map((item) => (
                  <li key={item} className="flex items-center gap-2.5 text-[12px] text-text-secondary">
                    <span className="w-1 h-1 rounded-full bg-accent-beige" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
    </div>
  );
}
