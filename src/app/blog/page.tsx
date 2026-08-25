import { supabase } from '@/lib/supabase';
import Navbar from '@/components/Navbar';
import Link from 'next/link';

export const revalidate = 60; // ISR para revalidar el listado de posts cada 60s

export default async function BlogListPage() {
  let posts = [];
  let errorMsg = null;

  try {
    const { data, error } = await supabase
      .from('vlog_posts')
      .select('*')
      .eq('published', true)
      .order('created_at', { ascending: false });

    if (error) throw error;
    posts = data || [];
  } catch (err: any) {
    console.error('Error al cargar posts del vlog:', err);
    errorMsg = 'No se pudieron cargar los artículos en este momento.';
  }

  return (
    <div className="flex flex-col min-h-screen bg-zinc-950 text-zinc-100">
      <Navbar />

      <main className="flex-grow pt-24 pb-16 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto w-full">
        <header className="mb-12 space-y-4">
          <h1 className="text-4xl font-extrabold tracking-tight bg-gradient-to-r from-emerald-400 to-teal-500 bg-clip-text text-transparent">
            Vlog & Artículos
          </h1>
          <p className="text-zinc-400 text-base max-w-2xl">
            Comparto aprendizajes, tutoriales y reflexiones sobre desarrollo web, arquitectura de software y tecnología.
          </p>
        </header>

        {errorMsg && (
          <div className="p-4 rounded-lg bg-red-950/30 border border-red-900 text-sm text-red-400 mb-8">
            {errorMsg}
          </div>
        )}

        {posts.length === 0 ? (
          <div className="p-16 rounded-xl border border-dashed border-zinc-800 text-center text-zinc-500">
            Aún no hay publicaciones disponibles. ¡Vuelve pronto!
          </div>
        ) : (
          <div className="grid gap-8">
            {posts.map((post) => (
              <article
                key={post.id}
                className="p-6 rounded-2xl bg-zinc-900/50 border border-zinc-900 hover:border-zinc-800 transition duration-300 flex flex-col md:flex-row gap-6"
              >
                {post.cover_image_url && (
                  <div className="w-full md:w-48 h-32 shrink-0 rounded-lg overflow-hidden bg-zinc-800 border border-zinc-800">
                    <img
                      src={post.cover_image_url}
                      alt={post.title}
                      className="w-full h-full object-cover hover:scale-105 transition duration-300"
                    />
                  </div>
                )}
                <div className="flex-grow flex flex-col justify-between space-y-2">
                  <div>
                    <span className="text-[10px] text-zinc-500 font-medium">
                      {new Date(post.created_at).toLocaleDateString('es-ES', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric',
                      })}
                    </span>
                    <h2 className="text-xl font-bold hover:text-emerald-400 transition duration-200 mt-1">
                      <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                    </h2>
                    {post.excerpt && (
                      <p className="text-sm text-zinc-400 line-clamp-2 mt-2 leading-relaxed">
                        {post.excerpt}
                      </p>
                    )}
                  </div>
                  <div className="pt-2">
                    <Link
                      href={`/blog/${post.slug}`}
                      className="text-xs font-semibold text-emerald-400 hover:text-emerald-350 transition inline-flex items-center gap-1"
                    >
                      Leer artículo →
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </main>

      <footer className="py-8 bg-zinc-950 border-t border-zinc-900 text-center text-xs text-zinc-500">
        <div className="max-w-4xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p>© {new Date().getFullYear()} emi.dev. Todos los derechos reservados.</p>
          <Link href="/" className="text-emerald-400 hover:underline">
            Volver al Inicio
          </Link>
        </div>
      </footer>
    </div>
  );
}
