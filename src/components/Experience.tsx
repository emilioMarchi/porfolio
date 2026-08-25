import { Briefcase, Calendar, GraduationCap, Download } from 'lucide-react';

interface TimelineItem {
  type: 'work' | 'education';
  title: string;
  subtitle: string;
  date: string;
  description: string;
}

export default function Experience() {
  const timeline: TimelineItem[] = [
    {
      type: 'work',
      title: 'Desarrollador / Prototipado en IA',
      subtitle: 'OVNI Studio · Porfolio / Laboratorio de Investigación y Prototipado Técnico',
      date: '2025 - Actualidad',
      description:
        'Diseño e integración de flujos RAG (Generación Aumentada por Recuperación) y búsqueda semántica sobre bases vectoriales con gestión dinámica de contexto. Desarrollo de arneses de ejecución, agentes autónomos y asistentes en tiempo real. Creación de paneles de control y aplicaciones web inteligentes para testeo técnico continuo.',
    },
    {
      type: 'work',
      title: 'Desarrollador Freelance / Profesional Independiente',
      subtitle: 'Desarrollo Web',
      date: '2022 - Actualidad',
      description:
        'Construcción integral de aplicaciones web responsivas (Fullstack). Despliegue de infraestructura en la nube, diseño y modelado de bases de datos relacionales, desarrollo de APIs y consumo de servicios cloud.',
    },
    {
      type: 'education',
      title: 'Taller de Inteligencia Artificial Local Privada y RAG',
      subtitle: 'UTN (Universidad Tecnológica Nacional)',
      date: 'En curso',
      description:
        'Formación especializada en la implementación y ejecución de LMs locales, procesamiento de contexto privado y tecnologías de búsqueda semántica (RAG).',
    },
    {
      type: 'education',
      title: 'Curso de Desarrollo Fullstack',
      subtitle: 'Coderhouse',
      date: '2022',
      description:
        'Formación práctica en maquetación frontend, programación backend, bases de datos y despliegue de aplicaciones en producción.',
    },
    {
      type: 'education',
      title: 'Formación Autodidacta',
      subtitle: 'Arquitectura de software, LMs locales, orquestación de agentes y automatización',
      date: 'Constante',
      description:
        'Investigación continua sobre optimización de pipelines, integraciones de modelos locales de IA, lógica de agentes autónomos y arquitecturas de software robustas.',
    },
  ];

  return (
    <section id="experiencia" className="py-20 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 animate-fade-in">
      <div className="text-center space-y-2">
        <h2 className="text-3xl font-bold tracking-tight bg-gradient-to-r from-emerald-400 to-teal-500 bg-clip-text text-transparent">
          Experiencia & Formación
        </h2>
        <p className="text-zinc-400 text-sm max-w-md mx-auto">
          Trayectoria profesional en desarrollo de software y mis hitos de aprendizaje continuo.
        </p>
      </div>

      {/* Línea de tiempo interactiva */}
      <div className="relative border-l border-zinc-800 ml-4 md:ml-6 space-y-8">
        {timeline.map((item, index) => {
          const Icon = item.type === 'work' ? Briefcase : GraduationCap;
          return (
            <div key={index} className="relative pl-8 md:pl-10">
              {/* Icono / Marcador */}
              <span className="absolute -left-[17px] top-1.5 flex items-center justify-center w-8 h-8 rounded-full bg-zinc-900 border border-zinc-800 text-emerald-400">
                <Icon className="w-4 h-4" />
              </span>

              {/* Contenedor del Hito */}
              <div className="p-5 rounded-2xl bg-zinc-900/40 border border-zinc-900 hover:border-zinc-800 transition duration-300 space-y-2">
                <span className="inline-flex items-center gap-1.5 text-[10px] font-semibold text-zinc-500">
                  <Calendar className="w-3 h-3" /> {item.date}
                </span>
                <h3 className="text-base font-bold text-zinc-100">{item.title}</h3>
                <h4 className="text-xs text-emerald-400/90 font-medium">{item.subtitle}</h4>
                <p className="text-zinc-400 text-xs leading-relaxed pt-1">{item.description}</p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Sección CV */}
      <div id="cv" className="pt-8 text-center">
        <div className="p-6 rounded-2xl bg-gradient-to-r from-zinc-900 to-zinc-950 border border-zinc-850 max-w-md mx-auto space-y-4">
          <h3 className="font-bold text-base">¿Quieres conocer más detalles?</h3>
          <p className="text-zinc-400 text-xs leading-relaxed">
            Puedes visualizar o descargar mi currículum completo en formato PDF, actualizado dinámicamente desde el panel administrativo.
          </p>
          <a
            href="/api/cv"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg text-xs font-bold text-zinc-950 bg-emerald-400 hover:bg-emerald-350 transition duration-200"
          >
            <Download className="w-4 h-4" /> Ver / Descargar CV (PDF)
          </a>
        </div>
      </div>
    </section>
  );
}
