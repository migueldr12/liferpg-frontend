import React from 'react';
import { Link } from 'react-router-dom';
import { Icon } from './Icon';

// Estado de pantalla guiado: nunca queda un hueco en blanco.
// kind: 'empty' (aún no hay datos), 'loading' (cargando; di QUÉ se carga) o 'error' (qué pasó y cómo arreglarlo).
// `action` = { label, to } para un enlace, o { label, onClick } para un botón.
export function EmptyState({ kind = 'empty', icon, title, children, action, secondary, compact = false }) {
  // compact = franja de una línea para avisos que van encima de otro contenido; sin compact ocupa el lugar de la pantalla.
  const iconName = icon ?? (kind === 'error' ? 'refresh' : kind === 'loading' ? 'clock' : 'spark');
  const role = kind === 'error' ? 'alert' : kind === 'loading' ? 'status' : undefined;
  return <section className={`empty-state empty-state--${kind}${compact ? ' empty-state--compact' : ''}`} role={role} aria-live={kind === 'loading' ? 'polite' : undefined}>
    <span className="empty-state__icon"><Icon name={iconName} size={28} /></span>
    <div className="empty-state__text">
      <h2>{title}</h2>
      {children && <p>{children}</p>}
    </div>
    {(action || secondary) && <div className="empty-state__actions">
      {[action, secondary].filter(Boolean).map((item, index) => {
        const cls = index === 0 ? 'empty-state__action' : 'empty-state__action empty-state__action--secondary';
        return item.to
          ? <Link key={item.label} className={cls} to={item.to}>{item.label}</Link>
          : <button key={item.label} className={cls} type="button" onClick={item.onClick}>{item.label}</button>;
      })}
    </div>}
  </section>;
}

// Línea de ayuda: explica un paso o por qué un control está deshabilitado.
export function Hint({ children, icon = 'help', id }) {
  return <p className="hint" id={id}><Icon name={icon} size={16} /><span>{children}</span></p>;
}
