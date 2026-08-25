'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { createClient } from '@/utils/supabase/client';
import Link from 'next/link';

export default function NewProjectPage() {
  const supabase = createClient();
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Form states
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [content, setContent] = useState('');
  const [demoUrl, setDemoUrl] = useState('');
  const [githubUrl, setGithubUrl] = useState('');
  const [techInput, setTechInput] = useState('');
  const [featured, setFeatured] = useState(false);

  // File Upload State
  const [file, setFile] = useState<File | null>(null);
  const [thumbnailUrl, setThumbnailUrl] = useState('');
  const [uploadingFile, setUploadingFile] = useState(false);

  // Subir archivo a Cloudflare R2 usando URL firmada
  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files || e.target.files.length === 0) return;
    const selectedFile = e.target.files[0];
    setFile(selectedFile);
    setUploadingFile(true);
    setError(null);

    try {
      // 1. Obtener la presigned URL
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

      // 2. Subir directamente a Cloudflare R2
      const uploadRes = await fetch(uploadUrl, {
        method: 'PUT',
        headers: {
          'Content-Type': selectedFile.type,
        },
        body: selectedFile,
      });

      if (!uploadRes.ok) throw new Error('Error al subir el archivo a Cloudflare R2.');

      setThumbnailUrl(publicUrl);
    } catch (err: any) {
      console.error(err);
      setError(err.message || 'Error en la subida del archivo.');
    } finally {
      setUploadingFile(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    // Procesar tecnologías separadas por coma
    const technologies = techInput
      .split(',')
      .map((t) => t.trim())
      .filter((t) => t.length > 0);

    try {
      const { error: dbError } = await supabase.from('projects').insert([
        {
          title,
          description,
          content,
          thumbnail_url: thumbnailUrl,
          demo_url: demoUrl,
          github_url: githubUrl,
          technologies,
          featured,
        },
      ]);

      if (dbError) throw dbError;

      router.push('/admin');
      router.refresh();
    } catch (err: any) {
      console.error(err);
      setError(err.message || 'Error al guardar el proyecto en la base de datos.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 p-6 md:p-12">
      <div className="max-w-3xl mx-auto space-y-8">
        <header className="flex items-center justify-between pb-6 border-b border-zinc-800">
          <div>
            <h1 className="text-2xl font-bold">Crear Nuevo Proyecto</h1>
            <p className="text-zinc-400 text-xs mt-1">Completa los campos para publicar tu proyecto.</p>
          </div>
          <Link
            href="/admin"
            className="px-3 py-1.5 text-xs bg-zinc-900 border border-zinc-800 rounded-lg hover:bg-zinc-800 text-zinc-300 transition"
          >
            Volver al Panel
          </Link>
        </header>

        {error && (
          <div className="p-4 rounded-lg bg-red-950/30 border border-red-900 text-sm text-red-400">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-sm font-semibold text-zinc-300">Título del Proyecto</label>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full px-3 py-2 bg-zinc-900 border border-zinc-800 rounded-lg text-sm focus:outline-none focus:border-emerald-500"
                placeholder="Ej. Mi Portfolio Espectacular"
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-semibold text-zinc-300">URL del Demo (Producción)</label>
              <input
                type="url"
                value={demoUrl}
                onChange={(e) => setDemoUrl(e.target.value)}
                className="w-full px-3 py-2 bg-zinc-900 border border-zinc-800 rounded-lg text-sm focus:outline-none focus:border-emerald-500"
                placeholder="https://mi-demo.vercel.app"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-sm font-semibold text-zinc-300">URL de GitHub</label>
              <input
                type="url"
                value={githubUrl}
                onChange={(e) => setGithubUrl(e.target.value)}
                className="w-full px-3 py-2 bg-zinc-900 border border-zinc-800 rounded-lg text-sm focus:outline-none focus:border-emerald-500"
                placeholder="https://github.com/usuario/repo"
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-semibold text-zinc-300">Tecnologías (separadas por comas)</label>
              <input
                type="text"
                required
                value={techInput}
                onChange={(e) => setTechInput(e.target.value)}
                className="w-full px-3 py-2 bg-zinc-900 border border-zinc-800 rounded-lg text-sm focus:outline-none focus:border-emerald-500"
                placeholder="React, Next.js, Tailwind CSS, PostgreSQL"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-semibold text-zinc-300">Descripción Corta</label>
            <textarea
              required
              rows={2}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full px-3 py-2 bg-zinc-900 border border-zinc-800 rounded-lg text-sm focus:outline-none focus:border-emerald-500"
              placeholder="Una breve descripción que se mostrará en la tarjeta del listado..."
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-semibold text-zinc-300">Detalle del Proyecto (Markdown)</label>
            <textarea
              rows={8}
              value={content}
              onChange={(e) => setContent(e.target.value)}
              className="w-full px-3 py-2 bg-zinc-900 border border-zinc-800 rounded-lg text-sm focus:outline-none focus:border-emerald-500 font-mono"
              placeholder="# Sobre el proyecto... \n\nEscribe el desarrollo y problemas resueltos aquí..."
            />
          </div>

          {/* Subida de Imagen a R2 */}
          <div className="space-y-2 p-6 bg-zinc-900 border border-zinc-800 rounded-xl">
            <label className="block text-sm font-semibold text-zinc-300">Miniatura / Imagen de Portada</label>
            <input
              type="file"
              accept="image/*,video/*"
              onChange={handleFileUpload}
              className="mt-2 block w-full text-xs text-zinc-400 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-xs file:font-semibold file:bg-zinc-800 file:text-zinc-200 hover:file:bg-zinc-700 cursor-pointer"
            />
            {uploadingFile && <p className="text-xs text-emerald-400 mt-2">Subiendo archivo a Cloudflare R2...</p>}
            {thumbnailUrl && (
              <div className="mt-4">
                <p className="text-xs text-zinc-400 mb-2">Archivo subido con éxito:</p>
                <img
                  src={thumbnailUrl}
                  alt="Previsualización"
                  className="max-h-40 rounded-lg border border-zinc-800 object-cover"
                />
              </div>
            )}
          </div>

          <div className="flex items-center gap-3">
            <input
              type="checkbox"
              id="featured"
              checked={featured}
              onChange={(e) => setFeatured(e.target.checked)}
              className="w-4 h-4 rounded text-emerald-500 bg-zinc-900 border-zinc-800 focus:ring-emerald-500"
            />
            <label htmlFor="featured" className="text-sm font-medium text-zinc-300 cursor-pointer">
              Destacar proyecto en la página de inicio
            </label>
          </div>

          <button
            type="submit"
            disabled={loading || uploadingFile}
            className="w-full py-2.5 rounded-lg font-semibold text-zinc-950 bg-gradient-to-r from-emerald-400 to-teal-500 hover:from-emerald-350 hover:to-teal-450 transition disabled:opacity-50 cursor-pointer"
          >
            {loading ? 'Guardando Proyecto...' : 'Crear Proyecto'}
          </button>
        </form>
      </div>
    </div>
  );
}
