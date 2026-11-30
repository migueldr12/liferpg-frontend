// Opciones y reglas del formulario "Crear cuenta" (M00). Mismas que constants/accountOptions.ts de la app móvil.

export const GENDER_OPTIONS = [
  { key: 'mujer', label: 'Mujer' },
  { key: 'hombre', label: 'Hombre' },
  { key: 'no_binario', label: 'No binario' },
  { key: 'prefiero_no_decir', label: 'Prefiero no decir' },
];

export const GOAL_OPTIONS = [
  { key: 'lectura', label: 'Mejorar mi lectura' },
  { key: 'ejercicio', label: 'Hacer más ejercicio' },
  { key: 'enfoque', label: 'Concentrarme mejor' },
  { key: 'sueno', label: 'Dormir mejor' },
  { key: 'animo', label: 'Cuidar mi ánimo' },
];

export const NAME_MAX = 40;
export const CUSTOM_GOAL_MAX = 60;
export const AGE_MIN = 1;
export const AGE_MAX = 120;

const pad = (n) => String(n).padStart(2, '0');
/** Fecha local en formato AAAA-MM-DD (lo que usa <input type="date">). */
export const isoDate = (date) => `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;

/** Edad cumplida hoy a partir de "AAAA-MM-DD"; null si la fecha no es válida o es futura. */
export function ageFromBirthDate(value, today = new Date()) {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value ?? '');
  if (!match) return null;
  const [year, month, day] = match.slice(1).map(Number);
  const birth = new Date(year, month - 1, day);
  if (birth.getFullYear() !== year || birth.getMonth() !== month - 1 || birth.getDate() !== day || birth > today) return null;
  let age = today.getFullYear() - year;
  if (today.getMonth() < month - 1 || (today.getMonth() === month - 1 && today.getDate() < day)) age -= 1;
  return age;
}

// Reglas de la contraseña; el formulario las muestra en vivo
export const PASSWORD_RULES = [
  { label: 'Mínimo 8 caracteres', test: (v) => v.length >= 8 },
  { label: 'Una letra mayúscula', test: (v) => /[A-ZÁÉÍÓÚÑ]/.test(v) },
  { label: 'Un número', test: (v) => /\d/.test(v) },
];

export const isValidPassword = (value) => PASSWORD_RULES.every((r) => r.test(value));
export const isValidEmail = (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
