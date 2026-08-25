'use client';

import { useState } from 'react';
import { Send, CheckCircle2, Mail, User, MessageSquare } from 'lucide-react';

export default function ContactSection() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    // TODO: Integrar con Supabase o servicio de correo real
    setTimeout(() => {
      setLoading(false);
      setSuccess(true);
      setName('');
      setEmail('');
      setMessage('');
    }, 1500);
  };

  return (
    <div className="space-y-8">
      <div className="space-y-2">
        <h2 className="text-2xl font-bold tracking-tight text-text-primary">Contacto</h2>
        <p className="text-text-secondary text-sm max-w-lg">
          ¿Tienes un proyecto en mente o quieres conversar? Envíame un mensaje directo.
        </p>
      </div>

      <div className="max-w-lg">
        {success ? (
          <div
            className="p-6 rounded-2xl border text-center space-y-3"
            style={{
              background: 'var(--accent-subtle)',
              borderColor: 'var(--accent)',
            }}
          >
            <CheckCircle2 className="w-10 h-10 text-accent mx-auto" />
            <h3 className="font-bold text-accent text-sm">¡Mensaje Enviado con Éxito!</h3>
            <p className="text-text-secondary text-xs leading-relaxed">
              Gracias por escribirme. Te responderé al correo electrónico proporcionado lo antes posible.
            </p>
            <button
              onClick={() => setSuccess(false)}
              className="text-xs font-semibold text-text-tertiary hover:text-text-primary underline cursor-pointer"
            >
              Enviar otro mensaje
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="space-y-1.5">
              <label className="flex items-center gap-1.5 text-xs font-semibold text-text-primary">
                <User className="w-3 h-3 text-text-tertiary" />
                Nombre
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-3 py-2.5 bg-bg-card border border-border rounded-xl text-sm text-text-primary placeholder:text-text-tertiary focus:outline-none focus:border-accent transition"
                placeholder="Tu nombre"
              />
            </div>

            <div className="space-y-1.5">
              <label className="flex items-center gap-1.5 text-xs font-semibold text-text-primary">
                <Mail className="w-3 h-3 text-text-tertiary" />
                Correo Electrónico
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-3 py-2.5 bg-bg-card border border-border rounded-xl text-sm text-text-primary placeholder:text-text-tertiary focus:outline-none focus:border-accent transition"
                placeholder="nombre@correo.com"
              />
            </div>

            <div className="space-y-1.5">
              <label className="flex items-center gap-1.5 text-xs font-semibold text-text-primary">
                <MessageSquare className="w-3 h-3 text-text-tertiary" />
                Mensaje
              </label>
              <textarea
                required
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="w-full px-3 py-2.5 bg-bg-card border border-border rounded-xl text-sm text-text-primary placeholder:text-text-tertiary focus:outline-none focus:border-accent transition resize-none"
                placeholder="Escribe tu mensaje aquí..."
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 rounded-xl text-xs font-semibold text-white bg-accent hover:bg-accent-hover flex items-center justify-center gap-2 transition cursor-pointer disabled:opacity-50"
            >
              {loading ? (
                'Enviando...'
              ) : (
                <>
                  Enviar Mensaje <Send className="w-3.5 h-3.5" />
                </>
              )}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
