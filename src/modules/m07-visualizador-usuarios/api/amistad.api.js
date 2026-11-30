import { usaApi } from '../../../config/env';
import { http } from '../../../api/httpClient';

const real = usaApi('visualizador');

// Formato del código personal: 4 + 4 caracteres sin 0/O/1/I/L.
export const CODE_PLACEHOLDER = 'Ej. ABCD-2345';
const CODE_REGEX = /^[A-Z2-9]{4}-[A-Z2-9]{4}$/;

/** Deja el código en mayúsculas con guion: "abcd 2345" → "ABCD-2345". Devuelve '' si aún está incompleto. */
export function formatCodeInput(value) {
  const raw = String(value ?? '').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 8);
  return raw.length > 4 ? `${raw.slice(0, 4)}-${raw.slice(4)}` : raw;
}

export const isCompleteCode = (value) => CODE_REGEX.test(formatCodeInput(value));

// Modo sin API (solo demostración): un código fijo por sesión y un único amigo de prueba.
const MOCK_MY_CODE = 'DEMS-2345';
const MOCK_FRIEND_CODE = 'ANAH-9332';

/** Tu código personal: es fijo; la API lo crea la primera vez que se pide. */
export async function getMiCodigo() {
  if (real) {
    const data = await http('/visualizador-usuarios/mi-codigo');
    return data.code;
  }
  return MOCK_MY_CODE;
}

/** Agrega a un amigo con su código. Lanza un Error con un mensaje que explica qué hacer. */
export async function agregarAmigo(code) {
  const normalized = formatCodeInput(code);
  if (real) {
    return http('/visualizador-usuarios/amigos', { method: 'POST', body: { code: normalized } });
  }
  if (normalized === MOCK_FRIEND_CODE) return { linked: true, friendId: 'ana.t', friendName: 'Ana Torres' };
  throw Object.assign(new Error('Ese código no existe. Revisa con tu amigo que lo escribiste igual.'), { status: 404 });
}
