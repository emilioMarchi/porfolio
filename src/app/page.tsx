import { supabase } from '@/lib/supabase';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import ProjectGrid from '@/components/ProjectGrid';
import Skills from '@/components/Skills';
import Experience from '@/components/Experience';
import Contact from '@/components/Contact';

// Proyectos de respaldo (placeholders) en caso de que la base de datos aún no tenga registros o falte configuración
const placeholderProjects = [
  {
    id: 'placeholder-1',
    title: 'E-commerce Moderno con Next.js',
    description: 'Plataforma de comercio electrónico de alto rendimiento con pasarela de pagos integrada, base de datos en tiempo real y panel de vendedor.',
    thumbnail_url: '',
    demo_url: 'https://demo-ecommerce.vercel.app',
    github_url: 'https://github.com',
    technologies: ['React', 'Next.js', 'Tailwind CSS', 'Supabase'],
  },
  {
    id: 'placeholder-2',
    title: 'Aplicación de Tareas Colaborativas',
    description: 'Espacio de trabajo interactivo para equipos donde se pueden asignar tareas, adjuntar archivos y chatear en tiempo real.',
    thumbnail_url: '',
    demo_url: 'https://demo-tasks.vercel.app',
    github_url: 'https://github.com',
    technologies: ['React', 'Next.js', 'Cloudflare R2', 'PostgreSQL'],
  },
];

export const revalidate = 60; // Revalidar la página cada 60 segundos (ISR)

export default async function Home() {
  let projects = [];

  try {
    const { data, error } = await supabase
      .from('projects')
      .select('*')
      .order('created_at', { ascending: false });

    if (!error && data && data.length > 0) {
      projects = data;
    } else {
      projects = placeholderProjects;
    }
  } catch (e) {
    console.error('Error al conectar con la base de datos de proyectos, usando placeholders:', e);
    projects = placeholderProjects;
  }

  return (
    <div className="flex flex-col min-h-screen">
      {/* Barra de Navegación fija */}
      <Navbar />

      {/* Secciones de la Landing Page */}
      <main className="flex-grow">
        <Hero />
        <ProjectGrid initialProjects={projects} />
        <Skills />
        <Experience />
        <Contact />
      </main>

      {/* Footer minimalista */}
      <footer className="py-8 bg-zinc-950 border-t border-zinc-900 text-center text-xs text-zinc-500">
        <div className="max-w-6xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p>© {new Date().getFullYear()} emi.dev. Todos los derechos reservados.</p>
          <div className="flex gap-4">
            <span className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
              Disponible para proyectos
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}
