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
      title: 'Desarrollador Full Stack Freelance',
      subtitle: 'Proyectos Independientes',
      date: '2024 - Presente',
      description:
        'Desarrollo de aplicaciones web modernas usando Next.js, integrando Supabase como backend y Cloudflare R2 para almacenamiento. Optimización SEO y de rendimiento.',
    },
    {
      type: 'work',
      title: 'Desarrollador Frontend Junior',
      subtitle: 'Agencia Digital TecnoWeb',
      date: '2023 - 2024',
      description:
        'Maquetación responsiva de sitios web corporativos y e-commerce con React y Tailwind CSS. Colaboración estrecha con equipos de diseño UI/UX.',
    },
    {
      type: 'education',
      title: 'Tecnicatura en Programación / Ingeniería de Software',
      subtitle: 'Universidad Tecnológica',
      date: '2021 - 2023',
      description:
        'Formación teórica y práctica en estructuras de datos, algoritmos, bases de datos relacionales y desarrollo ágil de software.',
    },
  ];

  return (
    <section id="experiencia" className="py-20 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
      <div className="text-center space-y-2">
        <h2 className="text-3xl font-bold tracking-tight">Experiencia & Educación</h2>
        <p className="text-zinc-400 text-sm max-w-md mx-auto">
          Mi trayectoria profesional e hitos académicos a lo largo de mi carrera en tecnología.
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
            Puedes descargar mi currículum en formato PDF. Se actualiza periódicamente desde el panel administrativo.
          </p>
          <a
            href="/cv.pdf"
            target="_blank"
            download
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg text-xs font-bold text-zinc-950 bg-emerald-400 hover:bg-emerald-350 transition duration-200"
          >
            <Download className="w-4 h-4" /> Descargar CV (PDF)
          </a>
        </div>
      </div>
    </section>
  );
}
