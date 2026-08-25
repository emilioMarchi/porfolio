import { login } from './actions';

interface LoginProps {
  searchParams: Promise<{ error?: string }>;
}

export default async function LoginPage({ searchParams }: LoginProps) {
  const resolvedParams = await searchParams;
  const error = resolvedParams.error;

  return (
    <div className="min-h-screen flex items-center justify-center bg-bg-primary text-text-primary px-4">
      <div className="w-full max-w-md p-6 md:p-8 rounded-2xl bg-bg-card border border-border space-y-6">
        <div className="text-center space-y-1.5">
          <h2 className="text-2xl font-bold tracking-tight text-text-primary">Administrador</h2>
          <p className="text-xs text-text-tertiary leading-relaxed">
            Ingresa tus credenciales para acceder al CMS del portafolio.
          </p>
        </div>

        <form action={login} className="space-y-5">
          {error && (
            <div className="p-3 text-xs text-red-400 bg-red-950/50 border border-red-900 rounded-xl text-center">
              {error === 'Invalid credentials' ? 'Credenciales incorrectas' : error}
            </div>
          )}

          <div className="space-y-1.5">
            <label htmlFor="email" className="block text-xs font-semibold text-text-primary">
              Correo Electrónico
            </label>
            <input
              id="email"
              name="email"
              type="email"
              required
              autoComplete="email"
              className="w-full px-3 py-2.5 bg-bg-secondary border border-border rounded-xl text-sm text-text-primary placeholder:text-text-tertiary focus:outline-none focus:border-accent transition"
              placeholder="nombre@correo.com"
            />
          </div>

          <div className="space-y-1.5">
            <label htmlFor="password" className="block text-xs font-semibold text-text-primary">
              Contraseña
            </label>
            <input
              id="password"
              name="password"
              type="password"
              required
              autoComplete="current-password"
              className="w-full px-3 py-2.5 bg-bg-secondary border border-border rounded-xl text-sm text-text-primary placeholder:text-text-tertiary focus:outline-none focus:border-accent transition"
              placeholder="••••••••"
            />
          </div>

          <button
            type="submit"
            className="w-full flex justify-center py-3 rounded-xl text-sm font-semibold text-white bg-accent hover:bg-accent-hover transition cursor-pointer"
          >
            Iniciar Sesión
          </button>
        </form>
      </div>
    </div>
  );
}
