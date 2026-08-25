import { createClient } from '@/utils/supabase/server';
import Link from 'next/link';

export default async function AdminBlogPage() {
  const supabase = await createClient();

  // Obtener los posts del blog
  const { data: posts, error } = await supabase
    .from('vlog_posts') // Mantenemos la tabla de base de datos intacta
    .select('*')
    .order('created_at', { ascending: false });

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 p-6 md:p-12">
      <div className="max-w-6xl mx-auto space-y-8">
        {/* Header */}
        <header className="flex items-center justify-between pb-6 border-b border-zinc-800">
          <div>
            <h1 className="text-3xl font-extrabold tracking-tight bg-gradient-to-r from-emerald-400 to-teal-500 bg-clip-text text-transparent">
              Administrar Blog
            </h1>
            <p className="text-zinc-400 text-sm mt-1">
              Crea, edita o elimina publicaciones de tu blog.
            </p>
          </div>
          <div className="flex gap-3">
            <Link
              href="/admin"
              className="px-4 py-2 text-sm font-semibold rounded-lg bg-zinc-900 border border-zinc-800 hover:bg-zinc-800 text-zinc-300 transition"
            >
              Volver al Panel
            </Link>
            <Link
              href="/admin/blog/nuevo"
              className="px-4 py-2 text-sm font-semibold rounded-lg bg-gradient-to-r from-emerald-400 to-teal-500 hover:from-emerald-350 hover:to-teal-450 text-zinc-950 transition"
            >
              + Nuevo Post
            </Link>
          </div>
        </header>

        {/* Listado de Posts */}
        <main className="space-y-6">
          {error && (
            <div className="p-4 rounded-lg bg-red-950/30 border border-red-900 text-sm text-red-400">
              Error al cargar publicaciones: {error.message}
            </div>
          )}

          {!posts || posts.length === 0 ? (
            <div className="p-12 rounded-xl border border-dashed border-zinc-800 text-center text-zinc-500">
              No tienes publicaciones creadas aún.
            </div>
          ) : (
            <div className="grid gap-4">
              {posts.map((post) => (
                <div
                  key={post.id}
                  className="p-4 rounded-xl bg-zinc-900 border border-zinc-800 flex items-center justify-between gap-4"
                >
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <h3 className="font-semibold text-lg truncate">{post.title}</h3>
                      {post.published ? (
                        <span className="px-2 py-0.5 text-[10px] rounded bg-emerald-950 text-emerald-400 border border-emerald-900 font-medium">
                          Publicado
                        </span>
                      ) : (
                        <span className="px-2 py-0.5 text-[10px] rounded bg-zinc-800 text-zinc-400 border border-zinc-700 font-medium">
                          Borrador
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-zinc-400 truncate mt-1">
                      slug: <span className="font-mono text-zinc-300">{post.slug}</span>
                    </p>
                    {post.excerpt && (
                      <p className="text-xs text-zinc-400 truncate mt-1 max-w-2xl">{post.excerpt}</p>
                    )}
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <Link
                      href={`/admin/blog/editar/${post.id}`}
                      className="px-3 py-1.5 text-xs rounded bg-zinc-800 hover:bg-zinc-700 text-zinc-200 transition"
                    >
                      Editar
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
