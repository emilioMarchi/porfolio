'use client';

import { useState, useEffect, useRef } from 'react';
import { Search, Terminal, ArrowRight, X } from 'lucide-react';

interface SearchItem {
  name: string;
  category: string;
  href: string;
}

export default function CommandPalette() {
  const [mounted, setMounted] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  const items: SearchItem[] = [
    { name: 'Ir a Inicio', category: 'Navegación', href: '#inicio' },
    { name: 'Ver Proyectos Destacados', category: 'Navegación', href: '#proyectos' },
    { name: 'Habilidades & Tecnologías', category: 'Navegación', href: '#habilidades' },
    { name: 'Experiencia Laboral y Educación', category: 'Navegación', href: '#experiencia' },
    { name: 'Formulario de Contacto', category: 'Navegación', href: '#contacto' },
    { name: 'Descargar Currículum (PDF)', category: 'Documentos', href: '#cv' },
    { name: 'Acceder al Panel de Administración', category: 'Admin', href: '/login' },
  ];

  // Filtrar los items de búsqueda en tiempo real
  const filtered = items.filter((item) =>
    item.name.toLowerCase().includes(query.toLowerCase()) ||
    item.category.toLowerCase().includes(query.toLowerCase())
  );

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        setIsOpen((prev) => !prev);
        setQuery('');
        setSelectedIndex(0);
      }

      if (!isOpen) return;

      if (e.key === 'Escape') {
        setIsOpen(false);
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelectedIndex((prev) => (prev + 1) % Math.max(1, filtered.length));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelectedIndex((prev) => (prev - 1 + filtered.length) % Math.max(1, filtered.length));
      } else if (e.key === 'Enter') {
        e.preventDefault();
        if (filtered[selectedIndex]) {
          navigate(filtered[selectedIndex].href);
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, filtered, selectedIndex]);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }, [isOpen]);

  const navigate = (href: string) => {
    setIsOpen(false);
    if (href.startsWith('#')) {
      const element = document.querySelector(href);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    } else {
      window.location.href = href;
    }
  };

  if (!mounted) return null;

  if (!isOpen) {
    // Retornamos un botón flotante discreto o un indicador de atajo en la esquina inferior derecha.
    return (
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-4 right-4 z-40 hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-zinc-200 hover:border-zinc-700 text-xs font-mono shadow-xl transition cursor-pointer"
      >
        <Search className="w-3.5 h-3.5" />
        Buscar
        <kbd className="px-1.5 py-0.5 rounded bg-zinc-950 border border-zinc-850 text-[10px]">
          Ctrl K
        </kbd>
      </button>
    );
  }

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-[15vh] px-4 bg-zinc-950/80 backdrop-blur-sm">
      {/* Backdrop click to close */}
      <div className="absolute inset-0" onClick={() => setIsOpen(false)} />

      {/* Caja del Buscador */}
      <div className="w-full max-w-lg rounded-2xl bg-zinc-900 border border-zinc-800 shadow-2xl overflow-hidden z-10 flex flex-col max-h-[60vh]">
        {/* Input de Búsqueda */}
        <div className="flex items-center gap-3 px-4 py-3 border-b border-zinc-850 bg-zinc-950/50">
          <Search className="w-5 h-5 text-zinc-500" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setSelectedIndex(0);
            }}
            placeholder="¿Qué estás buscando? (Navegar, CV, Proyectos...)"
            className="flex-grow bg-transparent border-0 text-sm text-zinc-200 focus:outline-none placeholder-zinc-500"
          />
          <button
            onClick={() => setIsOpen(false)}
            className="p-1 rounded hover:bg-zinc-800 text-zinc-500 hover:text-zinc-300 transition"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Listado de Resultados */}
        <div className="overflow-y-auto p-2 space-y-1">
          {filtered.length === 0 ? (
            <div className="p-8 text-center text-xs text-zinc-500">
              No se encontraron resultados para "{query}"
            </div>
          ) : (
            filtered.map((item, index) => (
              <button
                key={item.name}
                onClick={() => navigate(item.href)}
                onMouseEnter={() => setSelectedIndex(index)}
                className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-left transition cursor-pointer ${
                  selectedIndex === index
                    ? 'bg-emerald-500/10 text-emerald-400'
                    : 'text-zinc-300 hover:bg-zinc-850/50'
                }`}
              >
                <div className="flex items-center gap-3">
                  <Terminal className={`w-4 h-4 ${selectedIndex === index ? 'text-emerald-400' : 'text-zinc-500'}`} />
                  <div>
                    <p className="text-xs font-semibold">{item.name}</p>
                    <p className="text-[10px] text-zinc-500">{item.category}</p>
                  </div>
                </div>
                {selectedIndex === index && <ArrowRight className="w-3.5 h-3.5 text-emerald-400" />}
              </button>
            ))
          )}
        </div>

        {/* Footer del Buscador */}
        <div className="flex items-center justify-between px-4 py-2 border-t border-zinc-850 bg-zinc-950/20 text-[10px] text-zinc-500 font-mono">
          <div className="flex gap-3">
            <span>↑↓ para navegar</span>
            <span>↵ para seleccionar</span>
          </div>
          <span>ESC para salir</span>
        </div>
      </div>
    </div>
  );
}
