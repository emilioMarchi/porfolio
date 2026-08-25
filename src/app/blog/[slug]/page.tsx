import { supabase } from '@/lib/supabase';
import Navbar from '@/components/Navbar';
import Link from 'next/link';
import { notFound } from 'next/navigation';

export const revalidate = 60; // ISR para revalidar el detalle del post cada 60s

interface BlogPostProps {
  params: Promise<{ slug: string }>;
}

// Función básica y robusta de renderizado de Markdown a HTML seguro
function renderMarkdown(markdown: string): string {
  if (!markdown) return '';

  let html = markdown;

  // Sanitizar caracteres HTML básicos para evitar inyecciones XSS si vinieran del admin
  html = html
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');

  // Re-permitir bloques de código, links y formato controlados
  // Bloques de código (multilínea)
  html = html.replace(/```(\w*)\n([\s\S]*?)```/g, (_, lang, code) => {
    return `<pre class="bg-zinc-900 border border-zinc-800 p-4 rounded-lg overflow-x-auto my-6 font-mono text-xs text-zinc-300"><code class="language-${lang}">${code}</code></pre>`;
  });

  // Títulos h3, h2, h1
  html = html.replace(/^### (.*$)/gim, '<h3 class="text-lg font-bold text-zinc-100 mt-6 mb-2">$1</h3>');
  html = html.replace(/^## (.*$)/gim, '<h2 class="text-xl font-bold text-zinc-100 mt-8 mb-3 border-b border-zinc-800 pb-2">$1</h2>');
  html = html.replace(/^# (.*$)/gim, '<h1 class="text-2xl font-extrabold text-zinc-100 mt-10 mb-4">$1</h1>');

  // Listas ordenadas e independientes
  html = html.replace(/^\s*-\s+(.*$)/gim, '<li class="ml-4 list-disc text-zinc-300 mb-1">$1</li>');
  html = html.replace(/^\s*\*\s+(.*$)/gim, '<li class="ml-4 list-disc text-zinc-300 mb-1">$1</li>');
  html = html.replace(/^\s*\d+\.\s+(.*$)/gim, '<li class="ml-4 list-decimal text-zinc-300 mb-1">$1</li>');

  // Enlaces [texto](url)
  html = html.replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2" target="_blank" rel="noopener noreferrer" class="text-emerald-400 hover:underline font-medium">$1</a>');

  // Negrita e Itálica
  html = html.replace(/\*\*([\s\S]*?)\*\*/g, '<strong>$1</strong>');
  html = html.replace(/\*([\s\S]*?)\*/g, '<em>$1</em>');

  // Código en línea
  html = html.replace(/`([^`]+)`/g, '<code class="bg-zinc-900 border border-zinc-800 text-emerald-400 px-1.5 py-0.5 rounded font-mono text-xs">$1</code>');

  // Separar párrafos en bloques de texto separados por doble línea
  const paragraphs = html.split(/\n\n+/);
  html = paragraphs
    .map((p) => {
      const trimmed = p.trim();
      if (!trimmed) return '';
      // Si ya es un bloque HTML (título, pre, li), no lo envolvemos en un párrafo
      if (
        trimmed.startsWith('<h') ||
        trimmed.startsWith('<pre') ||
        trimmed.startsWith('<li') ||
        trimmed.startsWith('<ul') ||
        trimmed.startsWith('<ol')
      ) {
        return trimmed;
      }
      return `<p class="text-zinc-300 leading-relaxed mb-4">${trimmed.replace(/\n/g, '<br />')}</p>`;
    })
    .join('\n');

  return html;
}

export default async function BlogPostPage({ params }: BlogPostProps) {
  const { slug } = await params;
  let post = null;

  try {
    const { data, error } = await supabase
      .from('vlog_posts')
      .select('*')
      .eq('slug', slug)
      .single();

    if (error || !data) {
      return notFound();
    }
    post = data;
  } catch (err) {
    console.error('Error al cargar post individual:', err);
    return notFound();
  }

  const renderedContent = renderMarkdown(post.content);

  return (
    <div className="flex flex-col min-h-screen bg-zinc-950 text-zinc-100">
      <Navbar />

      <main className="flex-grow pt-24 pb-16 px-4 sm:px-6 lg:px-8 max-w-3xl mx-auto w-full">
        {/* Enlace para volver */}
        <div className="mb-8">
          <Link
            href="/blog"
            className="text-xs font-semibold text-zinc-400 hover:text-emerald-400 transition inline-flex items-center gap-1.5"
          >
            ← Volver al listado de artículos
          </Link>
        </div>

        <article className="space-y-8">
          {/* Metadata y Título */}
          <header className="space-y-4">
            <span className="text-xs text-zinc-500 font-medium">
              Publicado el{' '}
              {new Date(post.created_at).toLocaleDateString('es-ES', {
                year: 'numeric',
                month: 'long',
                day: 'numeric',
              })}
            </span>
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-zinc-100 leading-tight">
              {post.title}
            </h1>
            {post.excerpt && (
              <p className="text-base text-zinc-400 italic leading-relaxed border-l-2 border-emerald-500 pl-4 py-1">
                {post.excerpt}
              </p>
            )}
          </header>

          {/* Imagen de Portada */}
          {post.cover_image_url && (
            <div className="w-full h-64 sm:h-96 rounded-2xl overflow-hidden bg-zinc-900 border border-zinc-900">
              <img
                src={post.cover_image_url}
                alt={post.title}
                className="w-full h-full object-cover"
              />
            </div>
          )}

          {/* Contenido formateado */}
          <div
            className="prose prose-invert max-w-none text-zinc-300"
            dangerouslySetInnerHTML={{ __html: renderedContent }}
          />
        </article>
      </main>

      <footer className="py-8 bg-zinc-950 border-t border-zinc-900 text-center text-xs text-zinc-500 animate-fade-in">
        <div className="max-w-3xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p>© {new Date().getFullYear()} emi.dev. Todos los derechos reservados.</p>
          <Link href="/blog" className="text-emerald-400 hover:underline">
            Ver más artículos
          </Link>
        </div>
      </footer>
    </div>
  );
}
