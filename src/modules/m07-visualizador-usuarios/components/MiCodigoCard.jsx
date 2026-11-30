import React, { useState } from 'react';
import { Icon } from '../../../shared/components/Icon';
import { Hint } from '../../../shared/components/EmptyState';

// Tu código de amistad: es fijo y es tuyo. Se muestra solo cuando la API lo devolvió (nunca uno de ejemplo).
export function MiCodigoCard({ codigo, loading, error, onRetry }) {
  const [status, setStatus] = useState('');

  async function copiar() {
    try {
      await navigator.clipboard.writeText(codigo);
      setStatus('Código copiado. Pégalo en un mensaje para tu amigo.');
    } catch {
      setStatus('No se pudo copiar automáticamente. Selecciona el código y cópialo a mano.');
    }
  }

  async function compartir() {
    try {
      await navigator.share({ title: 'Agrégame en Life-RPG', text: `Mi código de amistad en Life-RPG: ${codigo}` });
    } catch {
      // La persona cerró el menú de compartir: no hay nada que corregir.
    }
  }

  return <section className="m07-panel m07-code-card" aria-labelledby="mi-codigo-titulo">
    <h2 id="mi-codigo-titulo"><Icon name="friends" size={20} /> Tu código de amistad</h2>
    {loading && <p className="m07-code-card__value" role="status" aria-label="Cargando tu código"><span className="skeleton">&nbsp;</span></p>}
    {!loading && error && <div role="alert">
      <p>No pudimos cargar tu código ({error.message}). Revisa tu conexión y vuelve a intentarlo.</p>
      <button className="m07-btn-secundario" type="button" onClick={onRetry}>Reintentar</button>
    </div>}
    {!loading && !error && codigo && <>
      <p className="m07-code-card__value" aria-label={`Tu código es ${codigo.split('').join(' ')}`}>{codigo}</p>
      <div className="m07-code-card__actions">
        <button className="m07-btn-primario" type="button" onClick={copiar}><Icon name="copy" size={18} /> Copiar código</button>
        {typeof navigator !== 'undefined' && navigator.share && <button className="m07-btn-secundario" type="button" onClick={compartir}><Icon name="share" size={18} /> Compartir</button>}
      </div>
      <p className="m07-code-card__status" role="status">{status}</p>
      <Hint>Este código es solo tuyo y no cambia. Compártelo con quien quieras en tu party: la otra persona lo escribe en «Agregar amigo».</Hint>
    </>}
  </section>;
}
