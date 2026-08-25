'use client';

import { useState, useEffect } from 'react';
import { createClient } from '@/utils/supabase/client';
import { Calendar, ArrowLeft, Clock } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { renderMarkdown, readingTime } from '@/lib/markdown';

interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  cover_image_url: string | null;
  published: boolean;
  created_at: string;
}

export default function BlogSection() {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);

  useEffect(() => {
    async function fetchPosts() {
      try {
        const supabase = createClient();
        const { data, error } = await supabase
          .from('vlog_posts')
          .select('*')
          .eq('published', true)
          .order('created_at', { ascending: false });

        if (!error && data) {
          setPosts(data);
        }
      } catch (err) {
        console.error('Error al cargar posts:', err);
      } finally {
        setLoading(false);
      }
    }

    fetchPosts();
  }, []);

  // Vista de artículo individual
  if (selectedPost) {
    const renderedContent = renderMarkdown(selectedPost.content);
    return (
      <div className="space-y-6">
        <button
          onClick={() => setSelectedPost(null)}
          className="inline-flex items-center gap-1.5 text-[12px] font-semibold text-text-tertiary hover:text-accent transition cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          Volver al listado
        </button>

        <article className="space-y-6">
          <header className="space-y-3">
            <span className="inline-flex items-center gap-1.5 text-[10px] font-semibold text-text-tertiary">
              <Calendar className="w-2.5 h-2.5" />
              {new Date(selectedPost.created_at).toLocaleDateString('es-ES', {
                year: 'numeric',
                month: 'long',
                day: 'numeric',
              })}
              <span className="mx-1">·</span>
              <Clock className="w-2.5 h-2.5" />
              {readingTime(selectedPost.content)} de lectura
            </span>
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-text-primary leading-tight">
              {selectedPost.title}
            </h1>
            {selectedPost.excerpt && (
              <p className="text-sm text-text-secondary italic leading-relaxed border-l-2 border-accent pl-4 py-1">
                {selectedPost.excerpt}
              </p>
            )}
          </header>

          {selectedPost.cover_image_url && (
            <div className="w-full h-48 sm:h-64 rounded-2xl overflow-hidden bg-bg-secondary border border-border">
              <img
                src={selectedPost.cover_image_url}
                alt={selectedPost.title}
                className="w-full h-full object-cover"
              />
            </div>
          )}

          <div
            className="max-w-none text-sm"
            dangerouslySetInnerHTML={{ __html: renderedContent }}
          />
        </article>
      </div>
    );
  }

  // Vista de listado
  return (
    <div className="space-y-8">
      <div className="space-y-2">
        <h2 className="text-2xl font-bold tracking-tight text-text-primary">Blog</h2>
        <p className="text-text-secondary text-sm max-w-lg">
          Aprendizajes, tutoriales y reflexiones sobre desarrollo, IA y tecnología.
        </p>
      </div>

      {loading ? (
        <div className="py-16 text-center text-text-tertiary text-sm">Cargando artículos...</div>
      ) : posts.length === 0 ? (
        <div className="p-12 rounded-2xl border border-dashed border-border text-center text-text-tertiary text-sm">
          Aún no hay publicaciones disponibles. ¡Vuelve pronto!
        </div>
      ) : (
        <div className="grid gap-5">
          <AnimatePresence mode="popLayout">
            {posts.map((post) => (
              <motion.button
                layout
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25 }}
                key={post.id}
                onClick={() => setSelectedPost(post)}
                className="w-full text-left group rounded-2xl bg-bg-card border border-border overflow-hidden hover:border-border-hover transition duration-300 flex flex-col sm:flex-row gap-0 cursor-pointer"
                style={{ boxShadow: 'var(--shadow)' }}
              >
                {post.cover_image_url && (
                  <div className="w-full sm:w-44 h-36 sm:h-auto shrink-0 bg-bg-secondary overflow-hidden">
                    <img
                      src={post.cover_image_url}
                      alt={post.title}
                      className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                    />
                  </div>
                )}
                <div className="p-5 flex flex-col justify-between gap-2 flex-grow">
                  <div className="space-y-1.5">
                    <span className="inline-flex items-center gap-1.5 text-[10px] font-semibold text-text-tertiary">
                      <Calendar className="w-2.5 h-2.5" />
                      {new Date(post.created_at).toLocaleDateString('es-ES', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric',
                      })}
                      <span className="mx-0.5">·</span>
                      <Clock className="w-2.5 h-2.5" />
                      {readingTime(post.content)}
                    </span>
                    <h3 className="text-base font-bold text-text-primary group-hover:text-accent transition">
                      {post.title}
                    </h3>
                    {post.excerpt && (
                      <p className="text-text-secondary text-xs line-clamp-2 leading-relaxed">
                        {post.excerpt}
                      </p>
                    )}
                  </div>
                  <span className="text-[11px] font-semibold text-accent mt-1">
                    Leer artículo →
                  </span>
                </div>
              </motion.button>
            ))}
          </AnimatePresence>
        </div>
      )}
    </div>
  );
}
