import { Code2, Server, Layout, ShieldAlert } from 'lucide-react';

interface SkillGroup {
  category: string;
  icon: any;
  items: string[];
}

export default function Skills() {
  const skillGroups: SkillGroup[] = [
    {
      category: 'Frontend',
      icon: Layout,
      items: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'Astro'],
    },
    {
      category: 'Backend & Bases de Datos',
      icon: Server,
      items: ['Node.js', 'Express', 'Supabase', 'PostgreSQL', 'RESTful APIs', 'GraphQL'],
    },
    {
      category: 'Almacenamiento & DevOps',
      icon: Code2,
      items: ['Cloudflare R2', 'AWS S3', 'Vercel', 'Netlify', 'Git / GitHub', 'Docker'],
    },
    {
      category: 'Otras Habilidades',
      icon: ShieldAlert,
      items: ['SEO Técnico', 'UI/UX Design', 'Optimización Web (Core Web Vitals)', 'Testing (Jest/Cypress)'],
    },
  ];

  return (
    <section id="habilidades" className="py-20 bg-zinc-900/30 border-y border-zinc-900">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center md:text-left space-y-2">
          <h2 className="text-3xl font-bold tracking-tight">Habilidades & Herramientas</h2>
          <p className="text-zinc-400 text-sm max-w-lg">
            Las tecnologías clave que utilizo para dar vida a tus proyectos de desarrollo web.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {skillGroups.map((group) => {
            const Icon = group.icon;
            return (
              <div
                key={group.category}
                className="p-6 rounded-2xl bg-zinc-900/60 border border-zinc-800 space-y-4 hover:border-zinc-700/80 transition duration-300"
              >
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-400">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-bold text-sm text-zinc-200">{group.category}</h3>
                </div>
                <ul className="space-y-2">
                  {group.items.map((item) => (
                    <li key={item} className="flex items-center gap-2 text-xs text-zinc-400">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500/80" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
