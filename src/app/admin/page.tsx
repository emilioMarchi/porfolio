'use client';

import { useState, useEffect } from 'react';
import { createClient } from '@/utils/supabase/client';
import { logout } from '../login/actions';
import {
  ArrowLeft, Plus, Pencil, Trash2, Upload, CheckCircle2,
  Eye, EyeOff, X, FileText, FolderKanban, BookOpen,
  LogOut, Star, ExternalLink, Calendar, Images,
} from 'lucide-react';

// ============ Types ============

interface Project {
  id: string;
  title: string;
  description: string;
  content: string;
  thumbnail_url: string;
  demo_url: string;
  github_url: string;
  technologies: string[];
  images: string[];
  featured: boolean;
}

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

type AdminView =
  | { type: 'list' }
  | { type: 'new-project' }
  | { type: 'edit-project'; id: string }
  | { type: 'new-post' }
  | { type: 'edit-post'; id: string };

// ============ Helper: File upload to R2 ============

async function uploadToR2(file: File): Promise<string> {
  const res = await fetch('/api/admin/upload-url', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ filename: file.name, contentType: file.type }),
  });
  if (!res.ok) throw new Error('Error al obtener la URL de subida.');
  const { uploadUrl, publicUrl } = await res.json();

  const uploadRes = await fetch(uploadUrl, {
    method: 'PUT',
    headers: { 'Content-Type': file.type },
    body: file,
  });
  if (!uploadRes.ok) throw new Error('Error al subir el archivo a Cloudflare R2.');
  return publicUrl;
}

// ============ Componente auxiliar: InputField ============

function InputField({
  label, value, onChange, required, placeholder, type = 'text',
}: {
  label: string; value: string; onChange: (v: string) => void;
  required?: boolean; placeholder?: string; type?: string;
}) {
  return (
    <div className="space-y-1.5">
      <label className="text-xs font-semibold text-text-primary">{label}</label>
      <input
        type={type}
        required={required}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full px-3 py-2.5 bg-bg-card border border-border rounded-xl text-sm text-text-primary placeholder:text-text-tertiary focus:outline-none focus:border-accent transition"
        placeholder={placeholder}
      />
    </div>
  );
}

// ============ Subcomponente: Formulario de Proyecto ============

function ProjectForm({
  initial,
  onSave,
  onCancel,
  onDelete,
}: {
  initial?: Project;
  onSave: () => void;
  onCancel: () => void;
  onDelete?: () => void;
}) {
  const supabase = createClient();
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [uploadingFile, setUploadingFile] = useState(false);
  const [uploadingGallery, setUploadingGallery] = useState(false);

  const [title, setTitle] = useState(initial?.title || '');
  const [description, setDescription] = useState(initial?.description || '');
  const [content, setContent] = useState(initial?.content || '');
  const [demoUrl, setDemoUrl] = useState(initial?.demo_url || '');
  const [githubUrl, setGithubUrl] = useState(initial?.github_url || '');
  const [techInput, setTechInput] = useState(initial?.technologies.join(', ') || '');
  const [featured, setFeatured] = useState(initial?.featured || false);
  const [thumbnailUrl, setThumbnailUrl] = useState(initial?.thumbnail_url || '');
  const [images, setImages] = useState<string[]>(initial?.images || []);

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files || !e.target.files[0]) return;
    setUploadingFile(true);
    setError(null);
    try {
      const url = await uploadToR2(e.target.files[0]);
      setThumbnailUrl(url);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setUploadingFile(false);
    }
  };

  const handleGalleryUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    e.target.value = '';
    if (files.length === 0) return;
    setUploadingGallery(true);
    setError(null);
    try {
      const urls: string[] = [];
      for (const file of files) {
        urls.push(await uploadToR2(file));
      }
      setImages((prev) => [...prev, ...urls]);
    } catch (err: any) {
      setError(err.message || 'Error al subir las imágenes.');
    } finally {
      setUploadingGallery(false);
    }
  };

  const removeImage = (url: string) => {
    setImages((prev) => prev.filter((img) => img !== url));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setError(null);

    const technologies = techInput.split(',').map((t) => t.trim()).filter((t) => t.length > 0);
    const payload = {
      title,
      description,
      content,
      thumbnail_url: thumbnailUrl,
      demo_url: demoUrl,
      github_url: githubUrl,
      technologies,
      images,
      featured,
    };

    try {
      if (initial) {
        const { error: dbError } = await supabase
          .from('projects')
          .update({ ...payload, updated_at: new Date().toISOString() })
          .eq('id', initial.id);
        if (dbError) throw dbError;
      } else {
        const { error: dbError } = await supabase.from('projects').insert([payload]);
        if (dbError) throw dbError;
      }
      onSave();
    } catch (err: any) {
      setError(err.message || 'Error al guardar.');
    } finally {
      setSaving(false);
    }
  };

  const isEdit = !!initial;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <button onClick={onCancel} className="inline-flex items-center gap-1.5 text-xs font-semibold text-text-tertiary hover:text-text-primary transition cursor-pointer">
          <ArrowLeft className="w-3.5 h-3.5" /> Volver al listado
        </button>
        {isEdit && onDelete && (
          <button onClick={onDelete} disabled={saving} className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 hover:bg-red-500/20 transition cursor-pointer">
            <Trash2 className="w-3 h-3" /> Eliminar
          </button>
        )}
      </div>

      <h2 className="text-xl font-bold text-text-primary">{isEdit ? 'Editar Proyecto' : 'Nuevo Proyecto'}</h2>

      {error && <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/20 text-sm text-red-400">{error}</div>}

      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <InputField label="Título" value={title} onChange={setTitle} required placeholder="Mi Portfolio" />
          <InputField label="URL del Demo" value={demoUrl} onChange={setDemoUrl} placeholder="https://demo.vercel.app" />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <InputField label="URL de GitHub" value={githubUrl} onChange={setGithubUrl} placeholder="https://github.com/user/repo" />
          <InputField label="Tecnologías (comas)" value={techInput} onChange={setTechInput} required placeholder="React, Next.js, Tailwind" />
        </div>
        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-text-primary">Descripción Corta</label>
          <textarea required rows={2} value={description} onChange={(e) => setDescription(e.target.value)} className="w-full px-3 py-2.5 bg-bg-card border border-border rounded-xl text-sm text-text-primary placeholder:text-text-tertiary focus:outline-none focus:border-accent transition resize-none" placeholder="Breve descripción para la tarjeta..." />
        </div>
        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-text-primary">Detalle (Markdown)</label>
          <textarea rows={6} value={content} onChange={(e) => setContent(e.target.value)} className="w-full px-3 py-2.5 bg-bg-card border border-border rounded-xl text-sm text-text-primary placeholder:text-text-tertiary focus:outline-none focus:border-accent transition resize-none font-mono" placeholder="# Sobre el proyecto..." />
        </div>

        {/* Upload */}
        <div className="p-5 bg-bg-secondary border border-border rounded-2xl space-y-3">
          <label className="text-xs font-semibold text-text-primary flex items-center gap-1.5"><Upload className="w-3.5 h-3.5 text-accent" /> Miniatura / Imagen de Portada</label>
          <input type="file" accept="image/*" onChange={handleFileUpload} className="block w-full text-xs text-text-tertiary cursor-pointer file:mr-3 file:px-3 file:py-2 file:rounded-xl file:border-0 file:text-xs file:font-semibold file:bg-bg-card file:text-text-primary file:cursor-pointer hover:file:bg-bg-card-hover file:transition" />
          {uploadingFile && <p className="text-xs text-accent animate-pulse">Subiendo a Cloudflare R2...</p>}
          {thumbnailUrl && <img src={thumbnailUrl} alt="Preview" className="max-h-32 rounded-xl border border-border object-cover mt-2" />}
        </div>

        {/* Galería de imágenes */}
        <div className="p-5 bg-bg-secondary border border-border rounded-2xl space-y-3">
          <label className="text-xs font-semibold text-text-primary flex items-center gap-1.5"><Images className="w-3.5 h-3.5 text-accent" /> Galería de Imágenes ({images.length})</label>
          <input
            type="file"
            accept="image/*"
            multiple
            onChange={handleGalleryUpload}
            disabled={uploadingGallery}
            className="block w-full text-xs text-text-tertiary cursor-pointer file:mr-3 file:px-3 file:py-2 file:rounded-xl file:border-0 file:text-xs file:font-semibold file:bg-bg-card file:text-text-primary file:cursor-pointer hover:file:bg-bg-card-hover file:transition"
          />
          {uploadingGallery && <p className="text-xs text-accent animate-pulse">Subiendo imágenes a Cloudflare R2...</p>}
          {images.length > 0 && (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
              {images.map((url, index) => (
                <div key={`${url}-${index}`} className="relative group aspect-video rounded-xl overflow-hidden border border-border bg-bg-secondary">
                  <img src={url} alt={`Galería ${index + 1}`} loading="lazy" className="w-full h-full object-cover" />
                  <button
                    type="button"
                    onClick={() => removeImage(url)}
                    aria-label={`Quitar imagen ${index + 1}`}
                    className="absolute top-1.5 right-1.5 p-1 rounded-lg bg-black/60 text-white opacity-0 group-hover:opacity-100 transition cursor-pointer"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </div>
              ))}
            </div>
          )}
          {images.length === 0 && <p className="text-[11px] text-text-tertiary">Puedes subir varias imágenes a la vez (Ctrl+clic o Shift+clic para seleccionar múltiples archivos).</p>}
        </div>

        <label className="flex items-center gap-2.5 text-sm text-text-secondary cursor-pointer">
          <input type="checkbox" checked={featured} onChange={(e) => setFeatured(e.target.checked)} className="w-4 h-4 rounded accent-[var(--accent)]" />
          Destacar en la página de inicio
        </label>

        <button type="submit" disabled={saving || uploadingFile || uploadingGallery} className="w-full py-3 rounded-xl text-sm font-semibold text-white bg-accent hover:bg-accent-hover transition cursor-pointer disabled:opacity-50">
          {saving ? 'Guardando...' : isEdit ? 'Guardar Cambios' : 'Crear Proyecto'}
        </button>
      </form>
    </div>
  );
}

// ============ Subcomponente: Formulario de Blog Post ============

function BlogPostForm({
  initial,
  onSave,
  onCancel,
  onDelete,
}: {
  initial?: BlogPost;
  onSave: () => void;
  onCancel: () => void;
  onDelete?: () => void;
}) {
  const supabase = createClient();
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [uploadingFile, setUploadingFile] = useState(false);

  const [title, setTitle] = useState(initial?.title || '');
  const [slug, setSlug] = useState(initial?.slug || '');
  const [excerpt, setExcerpt] = useState(initial?.excerpt || '');
  const [content, setContent] = useState(initial?.content || '');
  const [published, setPublished] = useState(initial?.published || false);
  const [coverImageUrl, setCoverImageUrl] = useState(initial?.cover_image_url || '');

  const handleTitleChange = (val: string) => {
    setTitle(val);
    if (!initial) {
      // Autogenerar slug solo al crear
      setSlug(
        val.toLowerCase().trim()
          .replace(/[^\w\s-]/g, '')
          .replace(/[\s_-]+/g, '-')
          .replace(/^-+|-+$/g, '')
      );
    }
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files || !e.target.files[0]) return;
    setUploadingFile(true);
    setError(null);
    try {
      const url = await uploadToR2(e.target.files[0]);
      setCoverImageUrl(url);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setUploadingFile(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setError(null);

    const payload = {
      title,
      slug,
      excerpt: excerpt || null,
      content,
      cover_image_url: coverImageUrl || null,
      published,
    };

    try {
      if (initial) {
        const { error: dbError } = await supabase
          .from('vlog_posts')
          .update({ ...payload, updated_at: new Date().toISOString() })
          .eq('id', initial.id);
        if (dbError) throw dbError;
      } else {
        const { error: dbError } = await supabase.from('vlog_posts').insert([payload]);
        if (dbError) throw dbError;
      }
      onSave();
    } catch (err: any) {
      setError(err.message || 'Error al guardar.');
    } finally {
      setSaving(false);
    }
  };

  const isEdit = !!initial;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <button onClick={onCancel} className="inline-flex items-center gap-1.5 text-xs font-semibold text-text-tertiary hover:text-text-primary transition cursor-pointer">
          <ArrowLeft className="w-3.5 h-3.5" /> Volver al listado
        </button>
        {isEdit && onDelete && (
          <button onClick={onDelete} disabled={saving} className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 hover:bg-red-500/20 transition cursor-pointer">
            <Trash2 className="w-3 h-3" /> Eliminar
          </button>
        )}
      </div>

      <h2 className="text-xl font-bold text-text-primary">{isEdit ? 'Editar Post' : 'Nuevo Post de Blog'}</h2>

      {error && <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/20 text-sm text-red-400">{error}</div>}

      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-text-primary">Título</label>
            <input type="text" required value={title} onChange={(e) => handleTitleChange(e.target.value)} className="w-full px-3 py-2.5 bg-bg-card border border-border rounded-xl text-sm text-text-primary placeholder:text-text-tertiary focus:outline-none focus:border-accent transition" placeholder="Novedades en React 19" />
          </div>
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-text-primary">Slug (URL)</label>
            <input type="text" required value={slug} onChange={(e) => setSlug(e.target.value)} className="w-full px-3 py-2.5 bg-bg-card border border-border rounded-xl text-sm text-text-primary placeholder:text-text-tertiary focus:outline-none focus:border-accent transition font-mono" placeholder="novedades-en-react-19" />
          </div>
        </div>

        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-text-primary">Resumen / Extracto</label>
          <textarea rows={2} value={excerpt} onChange={(e) => setExcerpt(e.target.value)} className="w-full px-3 py-2.5 bg-bg-card border border-border rounded-xl text-sm text-text-primary placeholder:text-text-tertiary focus:outline-none focus:border-accent transition resize-none" placeholder="Breve descripción introductoria..." />
        </div>

        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-text-primary">Contenido (Markdown)</label>
          <textarea required rows={12} value={content} onChange={(e) => setContent(e.target.value)} className="w-full px-3 py-2.5 bg-bg-card border border-border rounded-xl text-sm text-text-primary placeholder:text-text-tertiary focus:outline-none focus:border-accent transition resize-none font-mono" placeholder="# Mi artículo..." />
        </div>

        {/* Upload */}
        <div className="p-5 bg-bg-secondary border border-border rounded-2xl space-y-3">
          <label className="text-xs font-semibold text-text-primary flex items-center gap-1.5"><Upload className="w-3.5 h-3.5 text-accent" /> Imagen de Portada</label>
          <input type="file" accept="image/*" onChange={handleFileUpload} className="block w-full text-xs text-text-tertiary cursor-pointer file:mr-3 file:px-3 file:py-2 file:rounded-xl file:border-0 file:text-xs file:font-semibold file:bg-bg-card file:text-text-primary file:cursor-pointer hover:file:bg-bg-card-hover file:transition" />
          {uploadingFile && <p className="text-xs text-accent animate-pulse">Subiendo a Cloudflare R2...</p>}
          {coverImageUrl && <img src={coverImageUrl} alt="Preview" className="max-h-32 rounded-xl border border-border object-cover mt-2" />}
        </div>

        <label className="flex items-center gap-2.5 text-sm text-text-secondary cursor-pointer">
          <input type="checkbox" checked={published} onChange={(e) => setPublished(e.target.checked)} className="w-4 h-4 rounded accent-[var(--accent)]" />
          Publicar inmediatamente
        </label>

        <button type="submit" disabled={saving || uploadingFile} className="w-full py-3 rounded-xl text-sm font-semibold text-white bg-accent hover:bg-accent-hover transition cursor-pointer disabled:opacity-50">
          {saving ? 'Guardando...' : isEdit ? 'Guardar Cambios' : 'Crear Post'}
        </button>
      </form>
    </div>
  );
}

// ============ Dashboard Principal ============

export default function AdminDashboard() {
  const supabase = createClient();
  const [activeTab, setActiveTab] = useState<'projects' | 'blog'>('projects');
  const [view, setView] = useState<AdminView>({ type: 'list' });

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

  // Editing states (for loading individual records)
  const [editingProject, setEditingProject] = useState<Project | null>(null);
  const [editingPost, setEditingPost] = useState<BlogPost | null>(null);
  const [editLoading, setEditLoading] = useState(false);

  const loadData = async () => {
    try {
      setLoading(true);
      setError(null);

      const { data: { user }, error: userError } = await supabase.auth.getUser();
      if (userError || !user) throw new Error('No se pudo verificar la sesión.');
      setUserId(user.id);

      const { data: profile } = await supabase.from('profiles').select('cv_url').eq('id', user.id).single();
      if (profile) setCvUrl(profile.cv_url);

      const { data: projectsData, error: projError } = await supabase
        .from('projects')
        .select('*')
        .order('created_at', { ascending: false });
      if (projError) throw projError;
      setProjects(projectsData || []);

      const { data: blogData, error: blogError } = await supabase
        .from('vlog_posts')
        .select('*')
        .order('created_at', { ascending: false });
      if (blogError) throw blogError;
      setPosts(blogData || []);
    } catch (err: any) {
      setError(err.message || 'Error al cargar los datos.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { loadData(); }, []);

  // Cargar proyecto para editar
  const openEditProject = async (id: string) => {
    setEditLoading(true);
    try {
      const { data, error } = await supabase.from('projects').select('*').eq('id', id).single();
      if (error) throw error;
      setEditingProject(data);
      setView({ type: 'edit-project', id });
    } catch (err: any) {
      setError(err.message);
    } finally {
      setEditLoading(false);
    }
  };

  // Cargar post para editar
  const openEditPost = async (id: string) => {
    setEditLoading(true);
    try {
      const { data, error } = await supabase.from('vlog_posts').select('*').eq('id', id).single();
      if (error) throw error;
      setEditingPost(data);
      setView({ type: 'edit-post', id });
    } catch (err: any) {
      setError(err.message);
    } finally {
      setEditLoading(false);
    }
  };

  // Eliminar imágenes asociadas (portada + galería) del bucket R2
  const deleteProjectImages = async (project: Project) => {
    const urls = [project.thumbnail_url, ...(project.images || [])].filter(Boolean);
    if (urls.length === 0) return;
    try {
      await fetch('/api/admin/delete-images', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ urls }),
      });
      // Best-effort: si falla el borrado en R2 no se aborta la eliminación del proyecto
    } catch {
      // Ignorar errores de red: la fila se elimina igualmente
    }
  };

  // Eliminar proyecto
  const deleteProject = async (id: string) => {
    const project = projects.find((p) => p.id === id);
    if (!confirm('¿Eliminar este proyecto? Se borrarán también sus imágenes. Esta acción es irreversible.')) return;
    try {
      if (project) await deleteProjectImages(project);
      const { error } = await supabase.from('projects').delete().eq('id', id);
      if (error) throw error;
      goToList();
    } catch (err: any) {
      setError(err.message);
    }
  };

  // Eliminar post
  const deletePost = async (id: string) => {
    if (!confirm('¿Eliminar este post? Esta acción es irreversible.')) return;
    try {
      const { error } = await supabase.from('vlog_posts').delete().eq('id', id);
      if (error) throw error;
      goToList();
    } catch (err: any) {
      setError(err.message);
    }
  };

  const goToList = () => {
    setView({ type: 'list' });
    setEditingProject(null);
    setEditingPost(null);
    loadData();
  };

  const handleCvUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files || e.target.files.length === 0 || !userId) return;
    const file = e.target.files[0];
    if (file.type !== 'application/pdf') {
      setCvMessage('Solo se acepta formato PDF.');
      return;
    }
    setUploadingCv(true);
    setCvMessage(null);

    try {
      const publicUrl = await uploadToR2(new File([file], `cv-${Date.now()}.pdf`, { type: file.type }));

      const { error: dbError } = await supabase
        .from('profiles')
        .upsert({ id: userId, cv_url: publicUrl, updated_at: new Date().toISOString(), name: 'Administrador' });
      if (dbError) throw dbError;

      setCvUrl(publicUrl);
      setCvMessage('¡CV actualizado correctamente!');
    } catch (err: any) {
      setCvMessage(`Error: ${err.message}`);
    } finally {
      setUploadingCv(false);
    }
  };

  const handleLogout = async () => { await logout(); };

  // ========== Render ==========

  // Si estamos en una vista de formulario
  if (view.type !== 'list') {
    if (editLoading) {
      return (
        <div className="min-h-screen bg-bg-primary flex items-center justify-center">
          <p className="text-sm text-text-tertiary">Cargando...</p>
        </div>
      );
    }

    return (
      <div className="min-h-screen bg-bg-primary p-6 md:p-12">
        <div className="max-w-3xl mx-auto">
          {view.type === 'new-project' && (
            <ProjectForm onSave={goToList} onCancel={goToList} />
          )}
          {view.type === 'edit-project' && editingProject && (
            <ProjectForm initial={editingProject} onSave={goToList} onCancel={goToList} onDelete={() => deleteProject(view.id)} />
          )}
          {view.type === 'new-post' && (
            <BlogPostForm onSave={goToList} onCancel={goToList} />
          )}
          {view.type === 'edit-post' && editingPost && (
            <BlogPostForm initial={editingPost} onSave={goToList} onCancel={goToList} onDelete={() => deletePost(view.id)} />
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-bg-primary p-6 md:p-12">
      <div className="max-w-6xl mx-auto space-y-8">
        {/* Header */}
        <header className="flex flex-col sm:flex-row items-start sm:items-center justify-between pb-6 border-b border-border gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-text-primary">
              Panel de Administración
            </h1>
            <p className="text-text-secondary text-sm mt-1">Gestiona todo tu portafolio en un solo lugar.</p>
          </div>
          <button
            onClick={handleLogout}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-xl bg-bg-card border border-border hover:border-border-hover text-text-secondary hover:text-text-primary transition cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" />
            Cerrar Sesión
          </button>
        </header>

        {error && <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-sm text-red-400">{error}</div>}

        {loading ? (
          <div className="py-20 text-center text-text-tertiary text-sm">Cargando panel de control...</div>
        ) : (
          <main className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Sección Central: Listados por Pestaña */}
            <section className="lg:col-span-2 space-y-6">
              {/* Tabs */}
              <div className="flex border-b border-border gap-1">
                <TabButton label="Proyectos" icon={FolderKanban} active={activeTab === 'projects'} onClick={() => setActiveTab('projects')} />
                <TabButton label="Blog" icon={BookOpen} active={activeTab === 'blog'} onClick={() => setActiveTab('blog')} />
              </div>

              {/* Proyectos */}
              {activeTab === 'projects' && (
                <div className="space-y-5">
                  <div className="flex items-center justify-between">
                    <h2 className="text-lg font-bold text-text-primary">Proyectos</h2>
                    <button
                      onClick={() => setView({ type: 'new-project' })}
                      className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-xl text-white bg-accent hover:bg-accent-hover transition cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" /> Nuevo Proyecto
                    </button>
                  </div>

                  {projects.length === 0 ? (
                    <EmptyState text="No tienes proyectos creados aún." />
                  ) : (
                    <div className="grid gap-4">
                      {projects.map((project) => (
                        <div
                          key={project.id}
                          className="p-5 rounded-2xl bg-bg-card border border-border hover:border-border-hover transition duration-300 flex items-start gap-4"
                          style={{ boxShadow: 'var(--shadow)' }}
                        >
                          {/* Thumbnail */}
                          {project.thumbnail_url && (
                            <img
                              src={project.thumbnail_url}
                              alt={project.title}
                              className="w-20 h-14 rounded-xl object-cover shrink-0 border border-border"
                            />
                          )}

                          <div className="min-w-0 flex-1 space-y-2">
                            <div className="flex items-center gap-2 flex-wrap">
                              <h3 className="font-bold text-sm text-text-primary truncate">{project.title}</h3>
                              {project.featured && (
                                <span className="inline-flex items-center gap-1 px-2 py-0.5 text-[10px] rounded-full bg-accent-subtle text-accent font-semibold">
                                  <Star className="w-2.5 h-2.5" /> Destacado
                                </span>
                              )}
                            </div>
                            <p className="text-xs text-text-tertiary truncate">{project.description}</p>
                            <div className="flex flex-wrap gap-1.5">
                              {project.technologies.map((tech) => (
                                <span key={tech} className="px-2 py-0.5 rounded-full text-[10px] font-medium bg-bg-secondary text-text-secondary border border-border">{tech}</span>
                              ))}
                            </div>
                          </div>

                          <button
                            onClick={() => openEditProject(project.id)}
                            className="shrink-0 inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-xl bg-bg-secondary border border-border text-text-secondary hover:text-text-primary hover:border-border-hover transition cursor-pointer"
                          >
                            <Pencil className="w-3 h-3" /> Editar
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* Blog */}
              {activeTab === 'blog' && (
                <div className="space-y-5">
                  <div className="flex items-center justify-between">
                    <h2 className="text-lg font-bold text-text-primary">Artículos del Blog</h2>
                    <button
                      onClick={() => setView({ type: 'new-post' })}
                      className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-xl text-white bg-accent hover:bg-accent-hover transition cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" /> Nuevo Post
                    </button>
                  </div>

                  {posts.length === 0 ? (
                    <EmptyState text="No tienes publicaciones creadas aún." />
                  ) : (
                    <div className="grid gap-4">
                      {posts.map((post) => (
                        <div
                          key={post.id}
                          className="p-5 rounded-2xl bg-bg-card border border-border hover:border-border-hover transition duration-300 flex items-start gap-4"
                          style={{ boxShadow: 'var(--shadow)' }}
                        >
                          {/* Cover image */}
                          {post.cover_image_url && (
                            <img
                              src={post.cover_image_url}
                              alt={post.title}
                              className="w-20 h-14 rounded-xl object-cover shrink-0 border border-border"
                            />
                          )}

                          <div className="min-w-0 flex-1 space-y-1.5">
                            <div className="flex items-center gap-2 flex-wrap">
                              <h3 className="font-bold text-sm text-text-primary truncate">{post.title}</h3>
                              {post.published ? (
                                <span className="inline-flex items-center gap-1 px-2 py-0.5 text-[10px] rounded-full bg-accent-subtle text-accent font-semibold">
                                  <Eye className="w-2.5 h-2.5" /> Publicado
                                </span>
                              ) : (
                                <span className="inline-flex items-center gap-1 px-2 py-0.5 text-[10px] rounded-full bg-bg-secondary text-text-tertiary border border-border font-semibold">
                                  <EyeOff className="w-2.5 h-2.5" /> Borrador
                                </span>
                              )}
                            </div>
                            <div className="flex items-center gap-3 text-xs text-text-tertiary">
                              <span className="inline-flex items-center gap-1">
                                <Calendar className="w-3 h-3" />
                                {new Date(post.created_at).toLocaleDateString('es-ES', { year: 'numeric', month: 'short', day: 'numeric' })}
                              </span>
                              <span className="font-mono text-text-secondary text-[11px]">/{post.slug}</span>
                            </div>
                          </div>

                          <button
                            onClick={() => openEditPost(post.id)}
                            className="shrink-0 inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-xl bg-bg-secondary border border-border text-text-secondary hover:text-text-primary hover:border-border-hover transition cursor-pointer"
                          >
                            <Pencil className="w-3 h-3" /> Editar
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </section>

            {/* Sidebar: CV */}
            <aside className="space-y-6">
              <div
                className="p-6 rounded-2xl bg-bg-card border border-border space-y-5"
                style={{ boxShadow: 'var(--shadow)' }}
              >
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-xl bg-accent-subtle">
                    <FileText className="w-4 h-4 text-accent" />
                  </div>
                  <h2 className="text-sm font-bold text-text-primary">Gestión de CV</h2>
                </div>
                <p className="text-xs text-text-tertiary leading-relaxed">Sube tu CV actualizado en PDF. Se almacena en Cloudflare R2.</p>

                {cvUrl && (
                  <div className="p-3 bg-bg-secondary rounded-xl border border-border flex items-center justify-between gap-2">
                    <span className="text-xs text-text-secondary truncate">CV Actual subido</span>
                    <a href="/api/cv" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-xs font-semibold text-accent hover:text-accent-hover transition">
                      <ExternalLink className="w-3 h-3" /> Ver PDF
                    </a>
                  </div>
                )}

                <div className="space-y-2">
                  <label className="block text-xs font-semibold text-text-primary">Actualizar archivo PDF</label>
                  <input type="file" accept="application/pdf" onChange={handleCvUpload} disabled={uploadingCv} className="block w-full text-xs text-text-tertiary cursor-pointer file:mr-3 file:px-3 file:py-2 file:rounded-xl file:border-0 file:text-xs file:font-semibold file:bg-bg-secondary file:text-text-primary file:cursor-pointer hover:file:bg-bg-card-hover file:transition" />
                  {uploadingCv && <p className="text-xs text-accent animate-pulse">Subiendo CV a R2...</p>}
                  {cvMessage && (
                    <p className={`text-xs ${cvMessage.startsWith('Error') ? 'text-red-400' : 'text-accent'}`}>
                      {cvMessage.startsWith('Error') ? cvMessage : <><CheckCircle2 className="w-3 h-3 inline mr-1" />{cvMessage}</>}
                    </p>
                  )}
                </div>
              </div>

              {/* Stats resumen */}
              <div className="grid grid-cols-2 gap-3">
                <div
                  className="p-4 rounded-2xl bg-bg-card border border-border text-center space-y-1"
                  style={{ boxShadow: 'var(--shadow)' }}
                >
                  <p className="text-2xl font-bold text-text-primary">{projects.length}</p>
                  <p className="text-[11px] text-text-tertiary font-medium">Proyectos</p>
                </div>
                <div
                  className="p-4 rounded-2xl bg-bg-card border border-border text-center space-y-1"
                  style={{ boxShadow: 'var(--shadow)' }}
                >
                  <p className="text-2xl font-bold text-text-primary">{posts.length}</p>
                  <p className="text-[11px] text-text-tertiary font-medium">Posts</p>
                </div>
                <div
                  className="p-4 rounded-2xl bg-bg-card border border-border text-center space-y-1"
                  style={{ boxShadow: 'var(--shadow)' }}
                >
                  <p className="text-2xl font-bold text-accent">{posts.filter(p => p.published).length}</p>
                  <p className="text-[11px] text-text-tertiary font-medium">Publicados</p>
                </div>
                <div
                  className="p-4 rounded-2xl bg-bg-card border border-border text-center space-y-1"
                  style={{ boxShadow: 'var(--shadow)' }}
                >
                  <p className="text-2xl font-bold text-accent-beige">{projects.filter(p => p.featured).length}</p>
                  <p className="text-[11px] text-text-tertiary font-medium">Destacados</p>
                </div>
              </div>
            </aside>
          </main>
        )}
      </div>
    </div>
  );
}

// ============ Componentes auxiliares ============

function TabButton({ label, icon: Icon, active, onClick }: {
  label: string; icon: any; active: boolean; onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className={`px-4 pb-3 font-semibold text-sm transition relative cursor-pointer flex items-center gap-2 ${
        active ? 'text-accent' : 'text-text-tertiary hover:text-text-primary'
      }`}
    >
      <Icon className="w-4 h-4" />
      {label}
      {active && <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-accent rounded-full" />}
    </button>
  );
}

function EmptyState({ text }: { text: string }) {
  return (
    <div className="p-12 rounded-2xl border border-dashed border-border text-center text-text-tertiary text-sm">
      {text}
    </div>
  );
}
