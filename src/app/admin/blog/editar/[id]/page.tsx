'use client';

import { useState, useEffect, use } from 'react';
import { useRouter } from 'next/navigation';
import { createClient } from '@/utils/supabase/client';
import Link from 'next/link';

interface BlogPostPageProps {
  params: Promise<{ id: string }>;
}

export default function EditBlogPostPage({ params }: BlogPostPageProps) {
  const supabase = createClient();
  const router = useRouter();
  const { id } = use(params);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Form states
  const [title, setTitle] = useState('');
  const [slug, setSlug] = useState('');
  const [excerpt, setExcerpt] = useState('');
  const [content, setContent] = useState('');
  const [published, setPublished] = useState(false);

  // File Upload State
  const [coverImageUrl, setCoverImageUrl] = useState('');
  const [uploadingFile, setUploadingFile] = useState(false);

  useEffect(() => {
    async function loadPost() {
      try {
        const { data, error: dbError } = await supabase
          .from('vlog_posts')
          .select('*')
          .eq('id', id)
          .single();

        if (dbError) throw dbError;
        if (!data) throw new Error('Publicación no encontrada');

        setTitle(data.title);
        setSlug(data.slug);
        setExcerpt(data.excerpt || '');
        setContent(data.content);
        setCoverImageUrl(data.cover_image_url || '');
        setPublished(data.published);
      } catch (err: any) {
        console.error(err);
        setError(err.message || 'Error al cargar la publicación.');
      } finally {
        setLoading(false);
      }
    }

    loadPost();
  }, [id]);

  const handleTitleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setTitle(e.target.value);
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files || e.target.files.length === 0) return;
    const selectedFile = e.target.files[0];
    setUploadingFile(true);
    setError(null);

    try {
      const res = await fetch('/api/admin/upload-url', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          filename: selectedFile.name,
          contentType: selectedFile.type,
        }),
      });

      if (!res.ok) throw new Error('Error al obtener la URL de subida.');

      const { uploadUrl, publicUrl } = await res.json();

      const uploadRes = await fetch(uploadUrl, {
        method: 'PUT',
        headers: {
          'Content-Type': selectedFile.type,
        },
        body: selectedFile,
      });

      if (!uploadRes.ok) throw new Error('Error al subir el archivo a Cloudflare R2.');

      setCoverImageUrl(publicUrl);
    } catch (err: any) {
      console.error(err);
      setError(err.message || 'Error en la subida del archivo.');
    } finally {
      setUploadingFile(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setError(null);

    try {
      const { error: dbError } = await supabase
        .from('vlog_posts')
        .update({
          title,
          slug,
          excerpt: excerpt || null,
          content,
          cover_image_url: coverImageUrl || null,
          published,
          updated_at: new Date().toISOString(),
        })
        .eq('id', id);

      if (dbError) throw dbError;

      router.push('/admin/blog');
      router.refresh();
    } catch (err: any) {
      console.error(err);
      setError(err.message || 'Error al guardar la publicación.');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!confirm('¿Estás seguro de que deseas eliminar este post de blog? Esta acción es irreversible.')) return;
    setSaving(true);
    setError(null);

    try {
      const { error: dbError } = await supabase
        .from('vlog_posts')
        .delete()
        .eq('id', id);

      if (dbError) throw dbError;

      router.push('/admin/blog');
      router.refresh();
    } catch (err: any) {
      console.error(err);
      setError(err.message || 'Error al eliminar la publicación.');
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-zinc-950 text-zinc-150 flex items-center justify-center">
        <p className="text-sm text-zinc-400">Cargando publicación...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 p-6 md:p-12">
      <div className="max-w-3xl mx-auto space-y-8">
        <header className="flex items-center justify-between pb-6 border-b border-zinc-800">
          <div>
            <h1 className="text-2xl font-bold">Editar Post de Blog</h1>
            <p className="text-zinc-400 text-xs mt-1">Realiza modificaciones en tu publicación.</p>
          </div>
          <div className="flex gap-2">
            <button
              onClick={handleDelete}
              disabled={saving}
              className="px-3 py-1.5 text-xs bg-red-950/30 border border-red-900 rounded-lg hover:bg-red-900/40 text-red-400 transition"
            >
              Eliminar Post
            </button>
            <Link
              href="/admin/blog"
              className="px-3 py-1.5 text-xs bg-zinc-900 border border-zinc-800 rounded-lg hover:bg-zinc-800 text-zinc-300 transition"
            >
              Volver a Lista
            </Link>
          </div>
        </header>

        {error && (
          <div className="p-4 rounded-lg bg-red-950/30 border border-red-900 text-sm text-red-400">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-sm font-semibold text-zinc-300">Título de la Publicación</label>
              <input
                type="text"
                required
                value={title}
                onChange={handleTitleChange}
                className="w-full px-3 py-2 bg-zinc-900 border border-zinc-800 rounded-lg text-sm focus:outline-none focus:border-emerald-500"
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-semibold text-zinc-300">Slug (URL amigable)</label>
              <input
                type="text"
                required
                value={slug}
                onChange={(e) => setSlug(e.target.value)}
                className="w-full px-3 py-2 bg-zinc-900 border border-zinc-800 rounded-lg text-sm focus:outline-none focus:border-emerald-500 font-mono"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-semibold text-zinc-300">Resumen / Extracto</label>
            <textarea
              rows={2}
              value={excerpt}
              onChange={(e) => setExcerpt(e.target.value)}
              className="w-full px-3 py-2 bg-zinc-900 border border-zinc-800 rounded-lg text-sm focus:outline-none focus:border-emerald-500"
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-semibold text-zinc-300">Contenido del Post (Markdown)</label>
            <textarea
              required
              rows={12}
              value={content}
              onChange={(e) => setContent(e.target.value)}
              className="w-full px-3 py-2 bg-zinc-900 border border-zinc-800 rounded-lg text-sm focus:outline-none focus:border-emerald-500 font-mono"
            />
          </div>

          {/* Subida de Imagen a R2 */}
          <div className="space-y-2 p-6 bg-zinc-900 border border-zinc-800 rounded-xl">
            <label className="block text-sm font-semibold text-zinc-300">Imagen de Portada (Cover)</label>
            <input
              type="file"
              accept="image/*"
              onChange={handleFileUpload}
              className="mt-2 block w-full text-xs text-zinc-400 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-xs file:font-semibold file:bg-zinc-800 file:text-zinc-200 hover:file:bg-zinc-700 cursor-pointer"
            />
            {uploadingFile && <p className="text-xs text-emerald-400 mt-2">Subiendo imagen a Cloudflare R2...</p>}
            {coverImageUrl && (
              <div className="mt-4">
                <p className="text-xs text-zinc-400 mb-2">Imagen actual / subida:</p>
                <img
                  src={coverImageUrl}
                  alt="Previsualización de portada"
                  className="max-h-40 rounded-lg border border-zinc-800 object-cover"
                />
              </div>
            )}
          </div>

          <div className="flex items-center gap-3">
            <input
              type="checkbox"
              id="published"
              checked={published}
              onChange={(e) => setPublished(e.target.checked)}
              className="w-4 h-4 rounded text-emerald-500 bg-zinc-900 border-zinc-800 focus:ring-emerald-500"
            />
            <label htmlFor="published" className="text-sm font-medium text-zinc-300 cursor-pointer">
              Publicar artículo
            </label>
          </div>

          <button
            type="submit"
            disabled={saving || uploadingFile}
            className="w-full py-2.5 rounded-lg font-semibold text-zinc-950 bg-gradient-to-r from-emerald-400 to-teal-500 hover:from-emerald-350 hover:to-teal-450 transition disabled:opacity-50 cursor-pointer"
          >
            {saving ? 'Guardando...' : 'Guardar Cambios'}
          </button>
        </form>
      </div>
    </div>
  );
}
