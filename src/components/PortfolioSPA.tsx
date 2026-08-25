'use client';

import { useState, useEffect, useCallback } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Sun, Moon, User, Briefcase, Layers, BookOpen, Mail, Cpu, LayoutDashboard } from 'lucide-react';
import { GithubIcon, LinkedinIcon, InstagramIcon } from '@/components/SocialIcons';

// Secciones
import HomeSection from '@/components/sections/HomeSection';
import HeroSection from '@/components/sections/HeroSection';
import ProjectsSection from '@/components/sections/ProjectsSection';
import SkillsSection from '@/components/sections/SkillsSection';
import ExperienceSection from '@/components/sections/ExperienceSection';
import BlogSection from '@/components/sections/BlogSection';
import ContactSection from '@/components/sections/ContactSection';

type SectionId = 'inicio' | 'proyectos' | 'habilidades' | 'experiencia' | 'blog' | 'contacto';

const navItems: { id: SectionId; label: string; icon: any }[] = [
  { id: 'inicio', label: 'Inicio', icon: LayoutDashboard },
  { id: 'proyectos', label: 'Proyectos', icon: Briefcase },
  { id: 'habilidades', label: 'Skills', icon: Layers },
  { id: 'experiencia', label: 'Trayectoria', icon: Cpu },
  { id: 'blog', label: 'Blog', icon: BookOpen },
  { id: 'contacto', label: 'Contacto', icon: Mail },
];

interface PortfolioSPAProps {
  projects: any[];
}

export default function PortfolioSPA({ projects }: PortfolioSPAProps) {
  const [activeSection, setActiveSection] = useState<SectionId>('inicio');
  const [isDark, setIsDark] = useState(false);
  const [selectedProject, setSelectedProject] = useState<any>(null);

  const openProjectDetail = useCallback((project: any) => {
    setSelectedProject(project);
    setActiveSection('proyectos');
  }, []);

  useEffect(() => {
    const stored = localStorage.getItem('theme');
    if (stored === 'dark') {
      setIsDark(true);
    } else if (stored === 'light') {
      setIsDark(false);
    } else {
      setIsDark(window.matchMedia('(prefers-color-scheme: dark)').matches);
    }
  }, []);

  const toggleTheme = useCallback(() => {
    const next = !isDark;
    setIsDark(next);
    if (next) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [isDark]);

  const renderSection = () => {
    switch (activeSection) {
      case 'inicio':
        return <HomeSection initialProjects={projects} onNavigate={setActiveSection} onOpenProject={openProjectDetail} />;
      case 'proyectos':
        return (
          <ProjectsSection
            key={selectedProject?.id || 'list'}
            initialProjects={projects}
            initialSelected={selectedProject}
          />
        );
      case 'habilidades':
        return <SkillsSection />;
      case 'experiencia':
        return <ExperienceSection />;
      case 'blog':
        return <BlogSection />;
      case 'contacto':
        return <ContactSection />;
      default:
        return <HomeSection initialProjects={projects} onNavigate={setActiveSection} onOpenProject={openProjectDetail} />;
    }
  };

  return (
    <div className="flex h-screen overflow-hidden bg-bg-primary">
      {/* ===== Sidebar / Navegación lateral ===== */}
      <aside className="hidden md:flex flex-col justify-between w-[220px] shrink-0 border-r border-border bg-bg-secondary/50 px-4 py-6">
        {/* Branding */}
        <div className="space-y-8">
          <div className="space-y-1 px-2">
            <h1 className="text-base font-bold text-text-primary tracking-tight">
              Emilio Marchi
            </h1>
            <p className="text-[11px] text-text-tertiary font-medium">
              Dev · IA · OVNI Studio
            </p>
          </div>

          {/* Navigation links */}
          <nav className="space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveSection(item.id)}
                  className={`w-full flex items-center gap-3 px-3 py-2 rounded-xl text-[13px] font-medium transition-all duration-200 cursor-pointer ${
                    isActive
                      ? 'bg-accent-subtle text-accent shadow-sm'
                      : 'text-text-secondary hover:text-text-primary hover:bg-bg-card-hover'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {item.label}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Footer del sidebar */}
        <div className="space-y-4">
          <div className="flex items-center gap-3 px-2 text-text-tertiary">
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

          <button
            onClick={toggleTheme}
            className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-[12px] font-medium text-text-tertiary hover:text-text-primary hover:bg-bg-card-hover transition cursor-pointer"
          >
            {isDark ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
            {isDark ? 'Modo claro' : 'Modo oscuro'}
          </button>
        </div>
      </aside>

      {/* ===== Barra móvil superior ===== */}
      <div className="md:hidden fixed top-0 left-0 right-0 z-50 bg-nav-bg backdrop-blur-lg border-b border-border px-4 py-3 flex items-center justify-between">
        <h1 className="text-sm font-bold text-text-primary tracking-tight">Emilio Marchi</h1>
        <button onClick={toggleTheme} className="p-1.5 rounded-lg hover:bg-bg-card-hover transition cursor-pointer">
          {isDark ? <Sun className="w-4 h-4 text-text-secondary" /> : <Moon className="w-4 h-4 text-text-secondary" />}
        </button>
      </div>

      {/* ===== Contenido Principal ===== */}
      <main className="flex-1 overflow-y-auto pb-20 md:pb-0 pt-14 md:pt-0">
        <div className="max-w-4xl mx-auto px-4 sm:px-8 py-8 md:py-12">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeSection}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            >
              {renderSection()}
            </motion.div>
          </AnimatePresence>
        </div>
      </main>

      {/* ===== Barra móvil inferior (tab bar) ===== */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-nav-bg backdrop-blur-lg border-t border-border px-2 py-1.5 flex items-center justify-around">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeSection === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveSection(item.id)}
              className={`flex flex-col items-center gap-0.5 px-2 py-1 rounded-lg transition cursor-pointer ${
                isActive ? 'text-accent' : 'text-text-tertiary'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span className="text-[9px] font-medium">{item.label}</span>
            </button>
          );
        })}
      </nav>
    </div>
  );
}
