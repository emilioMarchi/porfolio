'use client';

import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { GithubIcon, LinkedinIcon, InstagramIcon } from '@/components/SocialIcons';

export default function Hero() {
  return (
    <section
      id="inicio"
      className="min-h-screen flex items-center justify-center pt-20 relative overflow-hidden bg-radial from-emerald-950/20 via-zinc-950 to-zinc-950"
    >
      {/* Elemento de diseño de fondo (Gradiente sutil) */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[500px] h-[500px] rounded-full bg-emerald-500/5 blur-[120px] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 text-center space-y-6 z-10">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-zinc-900 border border-zinc-800 text-xs font-medium text-emerald-400"
        >
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          Disponible para Freelance / Nuevos Proyectos
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-4xl sm:text-6xl font-extrabold tracking-tight"
        >
          Diseño y Desarrollo de{' '}
          <span className="bg-gradient-to-r from-emerald-400 to-teal-500 bg-clip-text text-transparent">
            Experiencias Digitales
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-zinc-400 text-base sm:text-xl max-w-2xl mx-auto font-light leading-relaxed"
        >
          Hola, soy <span className="text-zinc-200 font-medium">Emiliano</span>. Desarrollador Web Full Stack.
          Me especializo en crear aplicaciones web rápidas, optimizadas y visualmente atractivas utilizando el ecosistema moderno de React.
        </motion.p>

        {/* Acciones principales */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4"
        >
          <a
            href="#proyectos"
            className="w-full sm:w-auto px-6 py-3 rounded-lg text-sm font-semibold text-zinc-950 bg-gradient-to-r from-emerald-400 to-teal-500 hover:from-emerald-350 hover:to-teal-450 flex items-center justify-center gap-2 shadow-lg shadow-emerald-500/10 hover:shadow-emerald-500/20 transition duration-300"
          >
            Ver Proyectos <ArrowRight className="w-4 h-4" />
          </a>
          <a
            href="#contacto"
            className="w-full sm:w-auto px-6 py-3 rounded-lg text-sm font-semibold bg-zinc-900 border border-zinc-800 hover:bg-zinc-800 text-zinc-200 transition duration-300 flex items-center justify-center"
          >
            Contáctame
          </a>
        </motion.div>

        {/* Enlaces Sociales */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="flex justify-center gap-6 pt-8 text-zinc-500"
        >
          <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="hover:text-emerald-400 transition">
            <GithubIcon className="w-5 h-5" />
          </a>
          <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="hover:text-emerald-400 transition">
            <LinkedinIcon className="w-5 h-5" />
          </a>
          <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="hover:text-emerald-400 transition">
            <InstagramIcon className="w-5 h-5" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
