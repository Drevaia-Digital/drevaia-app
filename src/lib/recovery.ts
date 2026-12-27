// Detecta el enlace de «restablecer contraseña» ANTES de que Supabase lea y limpie la URL.
// lib/supabase.ts importa este módulo primero, así que siempre se ejecuta a tiempo.
const KEY = 'drevaia:recovery';
export const RESET_PATH = '/auth/reset-password';

function detect(): boolean {
  if (typeof window === 'undefined') return false;
  const { hash, pathname } = window.location;
  if (/[#&]type=recovery(&|$)/.test(hash) && /[#&]access_token=/.test(hash)) {
    try { sessionStorage.setItem(KEY, '1'); } catch { /* almacenamiento no disponible */ }
    // Si Supabase devolvió a otra página (p. ej. la portada), se lleva a la de cambio de contraseña.
    if (pathname !== RESET_PATH) window.history.replaceState(null, '', RESET_PATH + hash);
    return true;
  }
  return false;
}

/** true solo en la carga que viene del correo de recuperación. */
export const openedFromRecoveryLink = detect();

/** Se mantiene si la persona recarga la página antes de guardar su contraseña nueva. */
export function isRecovering(): boolean {
  if (openedFromRecoveryLink) return true;
  try { return sessionStorage.getItem(KEY) === '1'; } catch { return false; }
}

export function clearRecovery() {
  try { sessionStorage.removeItem(KEY); } catch { /* nada que limpiar */ }
}
