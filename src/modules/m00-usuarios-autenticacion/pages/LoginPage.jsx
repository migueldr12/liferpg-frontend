import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { AuthError, signInWithEmail, signInWithGoogle } from '../api/authService';
import { AuthShell, Busy, Field, PasswordInput } from '../components/AuthShell';
import { isValidEmail } from '../utils/accountOptions';

// M00 · Iniciar sesión (RF002 · RDF006). Google o correo y contraseña.
// Al entrar, las guardas de ruta llevan al jugador a donde le toca (Crear cuenta, Bienvenida o la app).
// Logo oficial de Google (cuatro colores), sobre el botón blanco que pide su guía de marca.
function GoogleLogo() {
  return <svg className="auth-google-logo" width="22" height="22" viewBox="0 0 48 48" aria-hidden="true" focusable="false">
    <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" />
    <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z" />
    <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z" />
    <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" />
  </svg>;
}

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [busy, setBusy] = useState(null); // 'email' | 'google' | null
  const [error, setError] = useState(null);

  const canSubmit = isValidEmail(email) && password.length > 0 && busy === null;

  async function run(kind, action) {
    setBusy(kind);
    setError(null);
    try {
      await action();
      // Sin quitar "busy": la pantalla cambia sola en cuanto el servidor identifica al usuario
    } catch (e) {
      setError(e instanceof AuthError ? e.message : 'No se pudo iniciar sesión. Intenta de nuevo.');
      setBusy(null);
    }
  }

  const submit = (e) => {
    e.preventDefault();
    if (canSubmit) run('email', () => signInWithEmail(email, password));
  };

  return (
    <AuthShell title="Inicia sesión" subtitle="Abre tu cuaderno para ver tu progreso y el de tus amigos.">
      <button type="button" className="auth-google" disabled={busy !== null} onClick={() => run('google', signInWithGoogle)} aria-label="Continuar con Google">
        {busy === 'google' ? <Busy busy /> : (<><GoogleLogo />Continuar con Google</>)}
      </button>

      <div className="auth-divider">o con tu correo</div>

      <form className="auth-form" onSubmit={submit} noValidate>
        <Field label="Correo">
          <input className="auth-input" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="tucorreo@ejemplo.com" autoComplete="email" autoCapitalize="none" spellCheck={false} />
        </Field>
        <Field label="Contraseña">
          <PasswordInput value={password} onChange={setPassword} placeholder="Tu contraseña" autoComplete="current-password" />
        </Field>
        <Link className="auth-link auth-link--end" to={`/acceso/recuperar${email ? `?email=${encodeURIComponent(email)}` : ''}`}>¿Olvidaste tu contraseña?</Link>

        {error && <p className="auth-error" role="alert">{error}</p>}

        {!canSubmit && !busy && <p className="auth-hint">Escribe un correo válido y tu contraseña para iniciar sesión.</p>}

        <button type="submit" className="auth-primary" disabled={!canSubmit}>
          <Busy busy={busy === 'email'}>Iniciar sesión</Busy>
        </button>
      </form>

      <Link className="auth-link" to="/acceso/crear-cuenta">¿Nuevo en Life-RPG? <strong>Crear cuenta</strong></Link>
    </AuthShell>
  );
}
