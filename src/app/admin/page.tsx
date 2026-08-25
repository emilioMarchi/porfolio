'use client';

import { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase';
import { logout } from '../login/actions';
import Link from 'next/link';

interface Project {
  id: string;
  title: string;
  description: string;
  technologies: string[];
}

interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  published: boolean;
}

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState<'projects' | 'blog'>('projects');
  
  // Data states
  const [projects, setProjects] = useState<Project[]>([]);
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [cvUrl, setCvUrl] = useState<string | null>(null);
  const [userId, setUserId] = useState<string | null>(null);

  // Status states
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [uploadingCv, setUploadingCv] = useState(false);
  const [cvMessage, setCvMessage] = useState<string | null>(null);

  useEffect(() => {
    async function loadData() {
      try {
        setLoading(true);
        setError(null);

        // 1. Obtener usuario
        const { data: { user }, error: userError } = await supabase.auth.getUser();
        if (userError || !user) {
          throw new Error('No se pudo verificar la sesión del administrador.');
        }
        setUserId(user.id);

        // 2. Obtener perfil para el CV
        const { data: profile } = await supabase
          .from('profiles')
          .select('cv_url')
          .eq('id', user.id)
          .single();

        if (profile) {
          setCvUrl(profile.cv_url);
        }

        // 3. Obtener proyectos
        const { data: projectsData, error: projError } = await supabase
          .from('projects')
          .select('id, title, description, technologies')
          .order('created_at', { ascending: false });

        if (projError) throw projError;
        setProjects(projectsData || []);

        // 4. Obtener posts de blog
        const { data: blogData, error: blogError } = await supabase
          .from('vlog_posts')
          .select('id, title, slug, excerpt, published')
          .order('created_at', { ascending: false });

        if (blogError) throw blogError;
        setPosts(blogData || []);

      } catch (err: any) {
        console.error(err);
        setError(err.message || 'Error al cargar los datos.');
      } finally {
        setLoading(false);
      }
    }

    loadData();
  }, []);

  const handleCvUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files || e.target.files.length === 0 || !userId) return;
    const file = e.target.files[0];
    
    if (file.type !== 'application/pdf') {
      setCvMessage('Por favor, selecciona únicamente un archivo PDF.');
      return;
    }

    setUploadingCv(true);
    setCvMessage(null);

    try {
      // 1. Obtener la presigned URL para subir el PDF
      const res = await fetch('/api/admin/upload-url', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          filename: `cv-${Date.now()}.pdf`,
          contentType: file.type,
        }),
      });

      if (!res.ok) throw new Error('Error al obtener la URL de subida de R2.');

      const { uploadUrl, publicUrl } = await res.json();

      // 2. Subir a Cloudflare R2
      const uploadRes = await fetch(uploadUrl, {
        method: 'PUT',
        headers: {
          'Content-Type': file.type,
        },
        body: file,
      });

      if (!uploadRes.ok) throw new Error('Error al subir el CV a Cloudflare R2.');

      // 3. Guardar URL en Supabase profiles (Upsert)
      const { error: dbError } = await supabase
        .from('profiles')
        .upsert({
          id: userId,
          cv_url: publicUrl,
          updated_at: new Date().toISOString(),
          name: 'Administrador' // Valor por defecto si no existía el registro
        });

      if (dbError) throw dbError;

      setCvUrl(publicUrl);
      setCvMessage('¡Currículum actualizado correctamente!');
    } catch (err: any) {
      console.error(err);
      setCvMessage(`Error: ${err.message}`);
    } finally {
      setUploadingCv(false);
    }
  };

  const handleLogout = async () => {
    await logout();
  };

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
              Gestiona todo tu portafolio en un solo lugar.
            </p>
          </div>
          <div className="flex gap-3">
            <button
              onClick={handleLogout}
              className="px-4 py-2 text-sm font-semibold rounded-lg bg-zinc-900 border border-zinc-800 hover:bg-zinc-800 text-zinc-300 transition duration-200 cursor-pointer"
            >
              Cerrar Sesión
            </button>
          </div>
        </header>

        {error && (
          <div className="p-4 rounded-lg bg-red-950/30 border border-red-900 text-sm text-red-400">
            {error}
          </div>
        )}

        {loading ? (
          <div className="py-20 text-center text-zinc-400 text-sm">Cargando panel de control...</div>
        ) : (
          /* Contenido Principal */
          <main className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Sección SPA Central: Listados por Pestaña */}
            <section className="lg:col-span-2 space-y-6">
              {/* Barra de pestañas SPA */}
              <div className="flex border-b border-zinc-800 gap-6">
                <button
                  onClick={() => setActiveTab('projects')}
                  className={`pb-3 font-semibold text-sm transition relative cursor-pointer ${
                    activeTab === 'projects' ? 'text-emerald-400' : 'text-zinc-400 hover:text-zinc-200'
                  }`}
                >
                  Proyectos del Portafolio
                  {activeTab === 'projects' && (
                    <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-emerald-400 rounded" />
                  )}
                </button>
                <button
                  onClick={() => setActiveTab('blog')}
                  className={`pb-3 font-semibold text-sm transition relative cursor-pointer ${
                    activeTab === 'blog' ? 'text-emerald-400' : 'text-zinc-400 hover:text-zinc-200'
                  }`}
                >
                  Publicaciones del Blog
                  {activeTab === 'blog' && (
                    <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-emerald-400 rounded" />
                  )}
                </button>
              </div>

              {/* Contenido Dinámico de la Pestaña Activa */}
              {activeTab === 'projects' ? (
                <div className="space-y-6 animate-fade-in">
                  <div className="flex items-center justify-between">
                    <h2 className="text-xl font-bold">Proyectos</h2>
                    <Link
                      href="/admin/proyectos/nuevo"
                      className="px-4 py-2 text-xs font-semibold rounded-lg bg-gradient-to-r from-emerald-400 to-teal-500 hover:from-emerald-350 hover:to-teal-450 text-zinc-950 transition duration-200"
                    >
                      + Nuevo Proyecto
                    </Link>
                  </div>

                  {projects.length === 0 ? (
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
                </div>
              ) : (
                <div className="space-y-6 animate-fade-in">
                  <div className="flex items-center justify-between">
                    <h2 className="text-xl font-bold">Artículos del Blog</h2>
                    <Link
                      href="/admin/blog/nuevo"
                      className="px-4 py-2 text-xs font-semibold rounded-lg bg-gradient-to-r from-emerald-400 to-teal-500 hover:from-emerald-350 hover:to-teal-450 text-zinc-950 transition duration-200"
                    >
                      + Nuevo Post
                    </Link>
                  </div>

                  {posts.length === 0 ? (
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
                          </div>
                          <div className="flex items-center gap-2">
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
                </div>
              )}
            </section>

            {/* Menú Lateral: CV y Detalles */}
            <aside className="space-y-6">
              <div className="p-6 rounded-xl bg-zinc-900 border border-zinc-800 space-y-4">
                <h2 className="text-lg font-bold">Gestión de CV</h2>
                <p className="text-xs text-zinc-400">
                  Sube tu currículum actualizado en formato PDF. Se almacenará en Cloudflare R2 y se vinculará a tu perfil público.
                </p>
                
                {/* Visualizador de CV actual */}
                {cvUrl && (
                  <div className="p-3 bg-zinc-950 rounded-lg border border-zinc-800 flex items-center justify-between gap-2">
                    <span className="text-xs text-zinc-300 truncate max-w-[150px]">CV Actual subido</span>
                    <a
                      href={cvUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-semibold text-emerald-400 hover:underline"
                    >
                      Ver PDF
                    </a>
                  </div>
                )}

                {/* Formulario de carga de CV */}
                <div className="space-y-2">
                  <label className="block text-xs font-semibold text-zinc-300">Actualizar archivo PDF</label>
                  <input
                    type="file"
                    accept="application/pdf"
                    onChange={handleCvUpload}
                    disabled={uploadingCv}
                    className="block w-full text-xs text-zinc-400 file:mr-3 file:py-1.5 file:px-3 file:rounded-lg file:border-0 file:text-[10px] file:font-semibold file:bg-zinc-800 file:text-zinc-200 hover:file:bg-zinc-700 cursor-pointer disabled:opacity-50"
                  />
                  {uploadingCv && <p className="text-[10px] text-emerald-400">Subiendo CV a Cloudflare R2...</p>}
                  {cvMessage && <p className="text-[10px] text-zinc-300">{cvMessage}</p>}
                </div>
              </div>
            </aside>
          </main>
        )}
      </div>
    </div>
  );
}
