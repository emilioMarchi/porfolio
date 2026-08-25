'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, Terminal } from 'lucide-react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isHome = pathname === '/';

  const navLinks = [
    { name: 'Inicio', href: isHome ? '#inicio' : '/#inicio' },
    { name: 'Proyectos', href: isHome ? '#proyectos' : '/#proyectos' },
    { name: 'Habilidades', href: isHome ? '#habilidades' : '/#habilidades' },
    { name: 'Experiencia', href: isHome ? '#experiencia' : '/#experiencia' },
    { name: 'Blog', href: '/blog' },
    { name: 'Contacto', href: isHome ? '#contacto' : '/#contacto' },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled || !isHome
          ? 'bg-zinc-950/80 backdrop-blur-md border-b border-zinc-900 py-3 shadow-lg'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-10">
          {/* Logo / Monograma */}
          <Link href="/" className="flex items-center gap-2 group">
            <Terminal className="w-5 h-5 text-emerald-400 group-hover:rotate-6 transition-transform" />
            <span className="font-mono font-bold tracking-tight text-lg">
              emi<span className="text-emerald-400">.dev</span>
            </span>
          </Link>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="text-sm font-medium text-zinc-400 hover:text-emerald-400 transition duration-200"
              >
                {link.name}
              </Link>
            ))}
            <a
              href="#cv"
              className="px-4 py-2 text-xs font-semibold rounded-lg bg-zinc-900 border border-zinc-800 hover:border-emerald-500/50 hover:bg-zinc-800 text-zinc-200 transition duration-300"
            >
              Ver CV
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-lg text-zinc-400 hover:text-zinc-150 hover:bg-zinc-900 transition focus:outline-none"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav Links */}
      {isOpen && (
        <div className="md:hidden bg-zinc-950/95 backdrop-blur-md border-b border-zinc-900 px-4 pt-2 pb-6 space-y-3">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="block px-3 py-2 rounded-lg text-base font-medium text-zinc-400 hover:text-emerald-400 hover:bg-zinc-900/55 transition"
            >
              {link.name}
            </Link>
          ))}
          <a
            href="#cv"
            onClick={() => setIsOpen(false)}
            className="block text-center w-full mt-4 px-4 py-2 text-sm font-semibold rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-200"
          >
            Ver CV
          </a>
        </div>
      )}
    </nav>
  );
}
