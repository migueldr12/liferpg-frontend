import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Icon } from '../../../shared/components/Icon';
import { BackLink } from '../../../shared/components/BackLink';
import { Hint } from '../../../shared/components/EmptyState';
import { CODE_PLACEHOLDER, formatCodeInput, isCompleteCode } from '../api/amistad.api';

// Formulario "Agregar amigo": se abre con un botón. El ejemplo del campo es un placeholder
// (no se puede copiar ni seleccionar), nunca un código real.
export function AgregarAmigoForm({ open, onOpen, onClose, onAdd, onAdded }) {
  const [code, setCode] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [added, setAdded] = useState(null);
  const input = useRef(null);

  useEffect(() => { if (open && !added) input.current?.focus(); }, [open, added]);

  if (!open) {
    return <button className="m07-btn-primario m07-add-trigger" type="button" aria-expanded="false" aria-controls="agregar-amigo" onClick={onOpen}>
      <Icon name="plus" size={18} /> Agregar amigo
    </button>;
  }

  function close() {
    setCode(''); setError(''); setAdded(null);
    onClose();
  }

  async function submit(event) {
    event.preventDefault();
    if (!isCompleteCode(code)) { setError('El código tiene 8 letras o números, por ejemplo ABCD-2345.'); return; }
    setBusy(true); setError('');
    try {
      const result = await onAdd(code);
      setAdded(result); setCode('');
      onAdded?.(result);
    } catch (err) {
      setError(err.message || 'No se pudo agregar. Inténtalo de nuevo.');
    } finally {
      setBusy(false);
    }
  }

  return <section className="m07-panel m07-add-form" id="agregar-amigo" aria-labelledby="agregar-amigo-titulo">
    <div className="back-row back-row--top"><BackLink onClick={close}>Cerrar y volver</BackLink></div>
    <h2 id="agregar-amigo-titulo"><Icon name="plus" size={20} /> Agregar amigo</h2>
    {added ? <div role="status" className="m07-add-form__done">
      <p><strong>¡{added.friendName ?? 'Tu amigo'} se unió a tu party!</strong> Ya puedes ver su progreso, mandarle regalos y stickers.</p>
      <div className="m07-add-form__actions">
        {added.friendId && <Link className="m07-btn-primario m07-cta-link" to={`/lite/amigos/perfil/${added.friendId}`}>Ver su ficha</Link>}
        <button className="m07-btn-secundario" type="button" onClick={() => setAdded(null)}>Agregar a otra persona</button>
      </div>
    </div> : <form onSubmit={submit} noValidate>
      <label className="m07-label" htmlFor="codigo-amigo">Código de tu amigo</label>
      <input id="codigo-amigo" ref={input} className="m07-search-input m07-code-input" inputMode="text" autoComplete="off" autoCapitalize="characters" spellCheck="false"
        maxLength={9} placeholder={CODE_PLACEHOLDER} value={code} aria-describedby="codigo-ayuda codigo-error" aria-invalid={Boolean(error)}
        onChange={(e) => { setCode(formatCodeInput(e.target.value)); setError(''); }} />
      <Hint id="codigo-ayuda">Pídele a tu amigo el código que aparece en su perfil, en «Tu código de amistad».</Hint>
      <p className="m07-add-form__error" id="codigo-error" role="alert">{error}</p>
      <div className="m07-add-form__actions">
        <button className="m07-btn-primario" type="submit" disabled={busy || !isCompleteCode(code)}>{busy ? 'Agregando…' : 'Agregar amigo'}</button>
        <button className="m07-btn-secundario" type="button" onClick={close}>Cancelar</button>
      </div>
      {!isCompleteCode(code) && <Hint>El botón se activa cuando escribes los 8 caracteres del código.</Hint>}
    </form>}
    <div className="back-row back-row--bottom"><BackLink onClick={close}>Cerrar y volver</BackLink></div>
  </section>;
}
