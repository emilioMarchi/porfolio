'use client';

import { motion } from 'framer-motion';
import { ArrowRight, MapPin, Mail, Layers, Cpu, Code2 } from 'lucide-react';
import { GithubIcon, LinkedinIcon, InstagramIcon } from '@/components/SocialIcons';

export default function Hero() {
  return (
    <section
      id="inicio"
      className="min-h-screen flex items-center justify-center pt-24 pb-16 relative overflow-hidden bg-radial from-emerald-950/20 via-zinc-950 to-zinc-950"
    >
      {/* Elemento de diseño de fondo (Gradiente sutil) */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[500px] h-[500px] rounded-full bg-emerald-500/5 blur-[120px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Columna Izquierda: Perfil Personal (5/12 de ancho en pantallas grandes) */}
          <div className="lg:col-span-5 space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-zinc-900 border border-zinc-800 text-[10px] sm:text-xs font-medium text-emerald-400"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              Disponible para proyectos / Prototipado
            </motion.div>

            <div className="space-y-3">
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="text-4xl sm:text-5xl font-extrabold tracking-tight text-zinc-150"
              >
                Emilio Marchi
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.15 }}
                className="text-sm font-semibold text-emerald-400 tracking-wider uppercase"
              >
                Desarrollador / Prototipado en IA
              </motion.p>
            </div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-zinc-400 text-sm sm:text-base font-light leading-relaxed"
            >
              Desarrollador enfocado en diseñar e implementar soluciones digitales con impacto real en problemáticas humanas y sociales. Concibo a la tecnología como un puente para la soberanía, la autonomía y la protección de la información.
            </motion.p>

            {/* Información Básica */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.25 }}
              className="space-y-2.5 text-xs text-zinc-400 pt-2 border-t border-zinc-900"
            >
              <div className="flex items-center gap-2.5">
                <MapPin className="w-4 h-4 text-emerald-400/80" />
                <span>Santa Fe, Argentina</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-emerald-400/80" />
                <a href="mailto:emiliomarchi.dev@gmail.com" className="hover:text-emerald-400 transition">
                  emiliomarchi.dev@gmail.com
                </a>
              </div>
            </motion.div>

            {/* Acciones principales */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-wrap items-center gap-3 pt-3"
            >
              <a
                href="#proyectos"
                className="px-5 py-2.5 rounded-lg text-xs font-semibold text-zinc-950 bg-gradient-to-r from-emerald-400 to-teal-500 hover:from-emerald-350 hover:to-teal-450 flex items-center justify-center gap-1.5 shadow-lg shadow-emerald-500/10 transition duration-300"
              >
                Proyectos <ArrowRight className="w-3.5 h-3.5" />
              </a>
              <a
                href="#contacto"
                className="px-5 py-2.5 rounded-lg text-xs font-semibold bg-zinc-900 border border-zinc-800 hover:bg-zinc-800 hover:border-zinc-700 text-zinc-200 transition duration-300 flex items-center justify-center"
              >
                Contacto
              </a>
            </motion.div>

            {/* Redes Sociales */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.35 }}
              className="flex gap-4 pt-3 text-zinc-500"
            >
              <a
                href="https://github.com/emilioMarchi"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-emerald-400 transition"
              >
                <GithubIcon className="w-5 h-5" />
              </a>
              <a
                href="https://www.linkedin.com/in/emilio-marchi/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-emerald-400 transition"
              >
                <LinkedinIcon className="w-5 h-5" />
              </a>
              <a
                href="https://www.instagram.com/ovnistudio_ar/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-emerald-400 transition"
              >
                <InstagramIcon className="w-5 h-5" />
              </a>
            </motion.div>
          </div>

          {/* Columna Derecha: OVNI STUDIO (7/12 de ancho en pantallas grandes) */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="p-6 sm:p-8 rounded-2xl bg-zinc-900/40 border border-zinc-900 shadow-2xl relative overflow-hidden backdrop-blur-sm group hover:border-zinc-800/80 transition duration-500"
            >
              {/* Luz ambiental sutil dentro de la tarjeta */}
              <div className="absolute top-0 right-0 w-48 h-48 rounded-full bg-emerald-500/5 blur-[60px] pointer-events-none group-hover:bg-emerald-500/10 transition-colors duration-500" />

              <div className="space-y-6">
                <div>
                  <span className="text-[10px] uppercase font-bold tracking-widest text-emerald-400 bg-emerald-950/40 px-2 py-0.5 rounded border border-emerald-900/60">
                    Proyecto Personal / Laboratorio
                  </span>
                  <h2 className="text-3xl font-black text-zinc-100 tracking-tight mt-3">
                    OVNI Studio
                  </h2>
                  <p className="text-zinc-400 text-xs sm:text-sm font-light mt-1.5 leading-relaxed">
                    Laboratorio de Investigación y Prototipado Técnico enfocado en el desarrollo de arquitecturas de IA locales y diseño de software soberano.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                  <div className="p-4 rounded-xl bg-zinc-950/65 border border-zinc-900 space-y-2">
                    <div className="flex items-center gap-2 text-emerald-400">
                      <Layers className="w-4 h-4" />
                      <h4 className="text-xs font-bold uppercase tracking-wider">RAG & Búsqueda Semántica</h4>
                    </div>
                    <p className="text-[11px] text-zinc-400 leading-relaxed font-light">
                      Diseño e integración de flujos de recuperación sobre bases vectoriales con gestión dinámica de contexto.
                    </p>
                  </div>

                  <div className="p-4 rounded-xl bg-zinc-950/65 border border-zinc-900 space-y-2">
                    <div className="flex items-center gap-2 text-emerald-400">
                      <Cpu className="w-4 h-4" />
                      <h4 className="text-xs font-bold uppercase tracking-wider">Agentes de IA</h4>
                    </div>
                    <p className="text-[11px] text-zinc-400 leading-relaxed font-light">
                      Desarrollo de asistentes autónomos, arneses de ejecución y sistemas en tiempo real para optimización.
                    </p>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-zinc-950/65 border border-zinc-900 space-y-2">
                  <div className="flex items-center gap-2 text-emerald-400">
                    <Code2 className="w-4 h-4" />
                    <h4 className="text-xs font-bold uppercase tracking-wider">Prototipado Operativo</h4>
                  </div>
                  <p className="text-[11px] text-zinc-400 leading-relaxed font-light">
                    Construcción rápida de paneles de control y aplicaciones web funcionales con integración de modelos de lenguaje (LLMs y LMs locales) e infraestructura en la nube.
                  </p>
                </div>
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
