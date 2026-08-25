'use client';

import { useState } from 'react';
import { Send, CheckCircle2 } from 'lucide-react';

export default function Contact() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    // Simular envío o integrar con Supabase/servicio de correo
    setTimeout(() => {
      setLoading(false);
      setSuccess(true);
      setName('');
      setEmail('');
      setMessage('');
    }, 1500);
  };

  return (
    <section id="contacto" className="py-20 max-w-xl mx-auto px-4 sm:px-6 space-y-12">
      <div className="text-center space-y-2">
        <h2 className="text-3xl font-bold tracking-tight">Contacto</h2>
        <p className="text-zinc-400 text-sm">
          ¿Tienes un proyecto en mente o quieres conversar? Envíame un mensaje directo.
        </p>
      </div>

      {success ? (
        <div className="p-6 rounded-2xl bg-emerald-950/20 border border-emerald-900 text-center space-y-3">
          <CheckCircle2 className="w-10 h-10 text-emerald-400 mx-auto" />
          <h3 className="font-bold text-emerald-400 text-sm">¡Mensaje Enviado con Éxito!</h3>
          <p className="text-zinc-400 text-xs leading-relaxed">
            Gracias por escribirme. Te responderé al correo electrónico proporcionado lo antes posible.
          </p>
          <button
            onClick={() => setSuccess(false)}
            className="text-xs font-semibold text-zinc-300 hover:text-white underline cursor-pointer"
          >
            Enviar otro mensaje
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-zinc-300">Nombre</label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-3 py-2.5 bg-zinc-900 border border-zinc-800 rounded-lg text-sm text-zinc-200 focus:outline-none focus:border-emerald-500 transition"
              placeholder="Tu nombre"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-zinc-300">Correo Electrónico</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-3 py-2.5 bg-zinc-900 border border-zinc-800 rounded-lg text-sm text-zinc-200 focus:outline-none focus:border-emerald-500 transition"
              placeholder="nombre@correo.com"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-zinc-300">Mensaje</label>
            <textarea
              required
              rows={4}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="w-full px-3 py-2.5 bg-zinc-900 border border-zinc-800 rounded-lg text-sm text-zinc-200 focus:outline-none focus:border-emerald-500 transition"
              placeholder="Escribe tu mensaje aquí..."
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 rounded-lg text-xs font-semibold text-zinc-950 bg-gradient-to-r from-emerald-400 to-teal-500 hover:from-emerald-350 hover:to-teal-450 flex items-center justify-center gap-2 shadow-lg shadow-emerald-500/5 transition cursor-pointer"
          >
            {loading ? 'Enviando...' : (
              <>
                Enviar Mensaje <Send className="w-3.5 h-3.5" />
              </>
            )}
          </button>
        </form>
      )}
    </section>
  );
}
