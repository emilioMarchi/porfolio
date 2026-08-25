'use client';

import { useState, useEffect } from 'react';
import { createClient } from '@/utils/supabase/client';
import {
  MapPin, Mail, Download, Briefcase, Layers, Cpu,
  Code2, BookOpen, Send, ArrowRight, ExternalLink,
  Calendar, GraduationCap, Server, Paintbrush, Database,
} from 'lucide-react';
import { GithubIcon, LinkedinIcon, InstagramIcon } from '@/components/SocialIcons';

type SectionId = 'inicio' | 'proyectos' | 'habilidades' | 'experiencia' | 'blog' | 'contacto';

interface HomeSectionProps {
  initialProjects: any[];
  onNavigate: (section: SectionId) => void;
  onOpenProject?: (project: any) => void;
}

interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  created_at: string;
}

interface SkillGroup {
  category: string;
  icon: any;
  color: string;
  items: string[];
}

const skillGroups: SkillGroup[] = [
  {
    category: 'IA & Data',
    icon: Cpu,
    color: 'text-accent',
    items: ['LMs Locales', 'LLMs', 'RAG', 'Bases Vectoriales', 'Agentes', 'Python'],
  },
  {
    category: 'Desarrollo & Backend',
    icon: Server,
    color: 'text-accent-blue',
    items: ['Node.js', 'Express.js', 'React', 'APIs REST', 'Next.js'],
  },
  {
    category: 'DB & Cloud',
    icon: Database,
    color: 'text-accent-beige',
    items: ['Supabase', 'PostgreSQL', 'Cloudflare R2', 'AWS S3'],
  },
  {
    category: 'Diseño',
    icon: Paintbrush,
    color: 'text-accent',
    items: ['Photoshop', 'Illustrator', 'Premiere Pro', 'UI/UX'],
  },
];

const timelinePreview = [
  {
    type: 'work' as const,
    title: 'Desarrollador / IA',
    subtitle: 'OVNI Studio',
    date: '2025 – Actualidad',
  },
  {
    type: 'work' as const,
    title: 'Desarrollador Freelance',
    subtitle: 'Profesional Independiente',
    date: '2022 – Actualidad',
  },
  {
    type: 'education' as const,
    title: 'IA Local Privada y RAG',
    subtitle: 'UTN',
    date: 'En curso',
  },
];

export default function HomeSection({ initialProjects, onNavigate, onOpenProject }: HomeSectionProps) {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [loadingPosts, setLoadingPosts] = useState(true);

  useEffect(() => {
    async function fetchPosts() {
      try {
        const supabase = createClient();
        const { data, error } = await supabase
          .from('vlog_posts')
          .select('id, title, slug, excerpt, created_at')
          .eq('published', true)
          .order('created_at', { ascending: false })
          .limit(3);

        if (!error && data) {
          setPosts(data);
        }
      } catch (err) {
        console.error('Error al cargar posts:', err);
      } finally {
        setLoadingPosts(false);
      }
    }
    fetchPosts();
  }, []);

  const featuredProjects = initialProjects.filter((p) => p.featured).slice(0, 3);
  const displayProjects = featuredProjects.length > 0 ? featuredProjects : initialProjects.slice(0, 3);

  return (
    <div className="space-y-8">
      {/* ===== PERFIL - Card principal ===== */}
      <div
        className="p-7 rounded-2xl bg-bg-card border border-border hover:border-border-hover transition duration-300"
        style={{ boxShadow: 'var(--shadow)' }}
      >
        <div className="flex flex-col sm:flex-row sm:items-start gap-6">
          <div className="flex-1 space-y-4">
            <div className="space-y-1.5">
              <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-text-primary">
                Emilio Marchi
              </h1>
              <p className="text-sm font-medium text-accent tracking-wide">
                Desarrollador · Prototipado en IA
              </p>
            </div>

            <p className="text-text-secondary text-sm leading-relaxed max-w-xl">
              Desarrollador enfocado en diseñar e implementar soluciones digitales con impacto real.
              Concibo a la tecnología como un puente para la soberanía, la autonomía y la protección de la información.
            </p>

            <div className="flex flex-wrap items-center gap-4 text-[13px] text-text-tertiary">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-accent-beige" />
                Santa Fe, Argentina
              </span>
              <a href="mailto:emiliomarchi.dev@gmail.com" className="inline-flex items-center gap-1.5 hover:text-accent transition">
                <Mail className="w-3.5 h-3.5 text-accent-blue" />
                emiliomarchi.dev@gmail.com
              </a>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-accent-subtle text-accent text-xs font-semibold">
                <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
                Disponible
              </span>
              <a
                href="/api/cv"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-border text-text-tertiary text-xs font-medium hover:text-text-primary hover:border-border-hover transition"
              >
                <Download className="w-3 h-3" />
                Descargar CV
              </a>
              <div className="flex items-center gap-3 ml-1 text-text-tertiary">
                <a href="https://github.com/emilioMarchi" target="_blank" rel="noopener noreferrer" className="hover:text-accent transition">
                  <GithubIcon className="w-4 h-4" />
                </a>
                <a href="https://www.linkedin.com/in/emilio-marchi/" target="_blank" rel="noopener noreferrer" className="hover:text-accent transition">
                  <LinkedinIcon className="w-4 h-4" />
                </a>
                <a href="https://www.instagram.com/ovnistudio_ar/" target="_blank" rel="noopener noreferrer" className="hover:text-accent transition">
                  <InstagramIcon className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>

          {/* OVNI Studio mini */}
          <div className="sm:w-64 shrink-0 p-5 rounded-xl bg-bg-secondary border border-border space-y-2.5">
            <span className="text-[10px] uppercase font-bold tracking-[0.15em] text-accent-beige">
              Laboratorio
            </span>
            <h3 className="text-base font-bold text-text-primary">OVNI Studio</h3>
            <p className="text-[13px] text-text-tertiary leading-relaxed">
              Investigación y prototipado en IA local y software soberano.
            </p>
            <div className="flex flex-wrap gap-2 pt-1">
              {[
                { icon: Layers, label: 'RAG' },
                { icon: Cpu, label: 'Agentes' },
                { icon: Code2, label: 'Proto' },
              ].map((item) => (
                <span
                  key={item.label}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-accent-subtle text-accent text-[11px] font-medium"
                >
                  <item.icon className="w-3 h-3" />
                  {item.label}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ===== PROYECTOS - Cards individuales ===== */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-accent-subtle">
              <Briefcase className="w-5 h-5 text-accent" />
            </div>
            <h3 className="text-sm font-bold text-text-primary">Proyectos</h3>
          </div>
          <button
            onClick={() => onNavigate('proyectos')}
            className="text-xs font-medium text-text-tertiary hover:text-accent transition cursor-pointer"
          >
            Ver todos <ArrowRight className="w-3.5 h-3.5 inline" />
          </button>
        </div>

        {displayProjects.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {displayProjects.map((project) => (
              <button
                key={project.id}
                onClick={() => (onOpenProject ? onOpenProject(project) : onNavigate('proyectos'))}
                className="text-left rounded-2xl bg-bg-card border border-border hover:border-border-hover transition duration-300 overflow-hidden cursor-pointer group flex flex-col"
                style={{ boxShadow: 'var(--shadow)' }}
              >
                {/* Imagen */}
                <div className="relative aspect-video bg-bg-secondary overflow-hidden">
                  {project.thumbnail_url ? (
                    <img
                      src={project.thumbnail_url}
                      alt={project.title}
                      className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-text-tertiary">
                      <Code2 className="w-8 h-8" />
                    </div>
                  )}
                </div>

                {/* Info */}
                <div className="p-4 space-y-2 flex-grow">
                  <h4 className="text-[13px] font-bold text-text-primary group-hover:text-accent transition truncate">
                    {project.title}
                  </h4>
                  <p className="text-xs text-text-tertiary line-clamp-2 leading-relaxed">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {project.technologies?.slice(0, 3).map((tech: string) => (
                      <span key={tech} className="px-2 py-0.5 rounded-full text-[10px] font-medium bg-accent-subtle text-accent">
                        {tech}
                      </span>
                    ))}
                    {project.technologies?.length > 3 && (
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-medium text-text-tertiary">
                        +{project.technologies.length - 3}
                      </span>
                    )}
                  </div>
                </div>
              </button>
            ))}
          </div>
        ) : (
          <div className="p-8 rounded-2xl border border-dashed border-border text-center">
            <p className="text-xs text-text-tertiary">No hay proyectos aún.</p>
          </div>
        )}

        {initialProjects.length > 3 && (
          <p className="text-xs text-text-tertiary text-center">
            +{initialProjects.length - 3} proyecto{initialProjects.length - 3 > 1 ? 's' : ''} más
          </p>
        )}
      </div>

      {/* ===== GRID DE SECCIONES ===== */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

        {/* --- SKILLS --- */}
        <button
          onClick={() => onNavigate('habilidades')}
          className="text-left p-6 rounded-2xl bg-bg-card border border-border hover:border-border-hover transition duration-300 space-y-5 cursor-pointer group"
          style={{ boxShadow: 'var(--shadow)' }}
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-xl bg-accent-blue-subtle">
                <Layers className="w-4.5 h-4.5 text-accent-blue" />
              </div>
              <h3 className="text-sm font-bold text-text-primary">Skills & Herramientas</h3>
            </div>
            <span className="text-xs font-medium text-text-tertiary group-hover:text-accent transition">
              Ver todo <ArrowRight className="w-3.5 h-3.5 inline" />
            </span>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {skillGroups.map((group) => {
              const Icon = group.icon;
              return (
                <div key={group.category} className="space-y-2.5">
                  <div className="flex items-center gap-2">
                    <Icon className={`w-4 h-4 ${group.color}`} />
                    <span className="text-xs font-bold text-text-primary">{group.category}</span>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {group.items.slice(0, 4).map((item) => (
                      <span key={item} className="px-2 py-0.5 rounded-md text-[11px] font-medium bg-bg-secondary text-text-secondary">
                        {item}
                      </span>
                    ))}
                    {group.items.length > 4 && (
                      <span className="px-2 py-0.5 rounded-md text-[11px] font-medium text-text-tertiary">
                        +{group.items.length - 4}
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </button>

        {/* --- TRAYECTORIA --- */}
        <button
          onClick={() => onNavigate('experiencia')}
          className="text-left p-6 rounded-2xl bg-bg-card border border-border hover:border-border-hover transition duration-300 space-y-5 cursor-pointer group"
          style={{ boxShadow: 'var(--shadow)' }}
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-xl bg-accent-subtle">
                <Cpu className="w-4.5 h-4.5 text-accent" />
              </div>
              <h3 className="text-sm font-bold text-text-primary">Trayectoria</h3>
            </div>
            <span className="text-xs font-medium text-text-tertiary group-hover:text-accent transition">
              Ver todo <ArrowRight className="w-3.5 h-3.5 inline" />
            </span>
          </div>

          <div className="relative border-l-2 border-border ml-3 space-y-4">
            {timelinePreview.map((item, index) => {
              const Icon = item.type === 'work' ? Briefcase : GraduationCap;
              return (
                <div key={index} className="relative pl-6">
                  <span className="absolute -left-[9px] top-0.5 flex items-center justify-center w-4 h-4 rounded-full bg-bg-card border-2 border-border">
                    <Icon className="w-2 h-2 text-accent" />
                  </span>
                  <div className="space-y-0.5">
                    <h4 className="text-[13px] font-semibold text-text-primary">{item.title}</h4>
                    <p className="text-xs text-accent font-medium">{item.subtitle}</p>
                    <span className="text-[11px] text-text-tertiary">{item.date}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </button>

        {/* --- BLOG --- */}
        <button
          onClick={() => onNavigate('blog')}
          className="text-left p-6 rounded-2xl bg-bg-card border border-border hover:border-border-hover transition duration-300 space-y-5 cursor-pointer group"
          style={{ boxShadow: 'var(--shadow)' }}
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-xl bg-accent-blue-subtle">
                <BookOpen className="w-4.5 h-4.5 text-accent-blue" />
              </div>
              <h3 className="text-sm font-bold text-text-primary">Blog</h3>
            </div>
            <span className="text-xs font-medium text-text-tertiary group-hover:text-accent transition">
              Ver todo <ArrowRight className="w-3.5 h-3.5 inline" />
            </span>
          </div>

          {loadingPosts ? (
            <div className="space-y-3">
              {[1, 2].map((i) => (
                <div key={i} className="h-10 rounded-lg bg-bg-secondary animate-pulse" />
              ))}
            </div>
          ) : posts.length > 0 ? (
            <div className="space-y-3.5">
              {posts.map((post) => (
                <div key={post.id} className="space-y-1">
                  <h4 className="text-[13px] font-semibold text-text-primary truncate">{post.title}</h4>
                  <div className="flex items-center gap-2.5">
                    <span className="inline-flex items-center gap-1 text-[11px] text-text-tertiary">
                      <Calendar className="w-3 h-3" />
                      {new Date(post.created_at).toLocaleDateString('es-ES', { month: 'short', day: 'numeric' })}
                    </span>
                    {post.excerpt && (
                      <p className="text-[11px] text-text-tertiary truncate">{post.excerpt}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="py-4 text-center">
              <p className="text-xs text-text-tertiary">Sin publicaciones aún</p>
              <p className="text-[11px] text-text-tertiary mt-1">¡Próximamente!</p>
            </div>
          )}
        </button>
      </div>

      {/* ===== CONTACTO - Card full width ===== */}
      <button
        onClick={() => onNavigate('contacto')}
        className="w-full text-left p-6 rounded-2xl bg-bg-card border border-border hover:border-border-hover transition duration-300 cursor-pointer group"
        style={{ boxShadow: 'var(--shadow)' }}
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="p-2.5 rounded-xl bg-accent-subtle">
              <Send className="w-5 h-5 text-accent" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-text-primary">¿Tienes un proyecto en mente?</h3>
              <p className="text-[13px] text-text-tertiary mt-0.5">
                Envíame un mensaje directo · emiliomarchi.dev@gmail.com
              </p>
            </div>
          </div>
          <span className="text-xs font-semibold text-text-tertiary group-hover:text-accent transition hidden sm:block">
            Contactar <ArrowRight className="w-3.5 h-3.5 inline" />
          </span>
        </div>
      </button>
    </div>
  );
}
