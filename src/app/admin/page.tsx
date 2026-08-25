import { createClient } from '@/utils/supabase/server';
import { logout } from '../login/actions';
import Link from 'next/link';

export default async function AdminDashboard() {
  const supabase = await createClient();

  // Obtener los proyectos existentes de Supabase
  const { data: projects, error } = await supabase
    .from('projects')
    .select('*')
    .order('created_at', { ascending: false });

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 p-6 md:p-12">
      <div className="max-w-6xl mx-auto space-y-8">
        {/* Header del Dashboard */}
        <header className="flex flex-col sm:flex-row items-start sm:items-center justify-between pb-6 border-b border-zinc-800 gap-4">
          <div>
            <h1 className="text-3xl font-extrabold tracking-tight bg-gradient-to-r from-emerald-400 to-teal-500 bg-clip-text text-transparent">
              Panel de Administración
            </h1>
            <p className="text-zinc-400 text-sm mt-1">
              Administra tus proyectos, publicaciones de blog y CV.
            </p>
          </div>
          <div className="flex gap-3">
            <form action={logout}>
              <button
                type="submit"
                className="px-4 py-2 text-sm font-semibold rounded-lg bg-zinc-900 border border-zinc-800 hover:bg-zinc-800 text-zinc-300 transition duration-200 cursor-pointer"
              >
                Cerrar Sesión
              </button>
            </form>
          </div>
        </header>

        {/* Contenido Principal */}
        <main className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Listado y gestión de Proyectos */}
          <section className="lg:col-span-2 space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold">Proyectos del Portafolio</h2>
              <Link
                href="/admin/proyectos/nuevo"
                className="px-4 py-2 text-xs font-semibold rounded-lg bg-gradient-to-r from-emerald-400 to-teal-500 hover:from-emerald-350 hover:to-teal-450 text-zinc-950 transition duration-200"
              >
                + Nuevo Proyecto
              </Link>
            </div>

            {error && (
              <div className="p-4 rounded-lg bg-red-950/30 border border-red-900 text-sm text-red-400">
                Error al cargar proyectos: {error.message}
              </div>
            )}

            {!projects || projects.length === 0 ? (
              <div className="p-12 rounded-xl border border-dashed border-zinc-800 text-center text-zinc-500">
                No tienes proyectos creados aún.
              </div>
            ) : (
              <div className="grid gap-4">
                {projects.map((project) => (
                  <div
                    key={project.id}
                    className="p-4 rounded-xl bg-zinc-900 border border-zinc-800 flex items-center justify-between gap-4"
                  >
                    <div>
                      <h3 className="font-semibold text-lg">{project.title}</h3>
                      <p className="text-xs text-zinc-400 truncate max-w-md">{project.description}</p>
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        {project.technologies.map((tech: string) => (
                          <span
                            key={tech}
                            className="px-2 py-0.5 rounded text-[10px] bg-zinc-950 text-emerald-400 border border-zinc-800"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Link
                        href={`/admin/proyectos/editar/${project.id}`}
                        className="px-3 py-1.5 text-xs rounded bg-zinc-800 hover:bg-zinc-700 text-zinc-200 transition"
                      >
                        Editar
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>

          {/* Menú de herramientas auxiliares */}
          <aside className="space-y-6">
            <div className="p-6 rounded-xl bg-zinc-900 border border-zinc-800 space-y-4">
              <h2 className="text-lg font-bold">Gestión de CV</h2>
              <p className="text-xs text-zinc-400">
                Sube tu currículum actualizado en formato PDF. Se almacenará en Supabase y reemplazará automáticamente tu versión anterior.
              </p>
              {/* Formulario/Input simplificado para cargar CV */}
              <div className="border border-dashed border-zinc-800 p-4 rounded-lg text-center cursor-pointer hover:border-emerald-500 transition">
                <span className="text-xs text-emerald-400">Pronto disponible</span>
              </div>
            </div>

            <div className="p-6 rounded-xl bg-zinc-900 border border-zinc-800 space-y-4">
              <h2 className="text-lg font-bold">Publicaciones del Vlog</h2>
              <p className="text-xs text-zinc-400">
                Escribe entradas en Markdown para el Vlog del portafolio.
              </p>
              <Link
                href="/admin/vlog"
                className="block text-center px-4 py-2 text-xs font-semibold rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-200 transition"
              >
                Ir a Vlog
              </Link>
            </div>
          </aside>
        </main>
      </div>
    </div>
  );
}
