import React from 'react';
import { Link } from 'react-router-dom';
import { Icon } from './Icon';

// Botón de regreso. Se coloca al inicio y al final de las pantallas con formularios o contenido largo,
// para poder volver sin recorrer toda la página. Con `to` es un enlace; con `onClick`, un botón.
export function BackLink({ to, onClick, children = 'Volver', className = '' }) {
  const classes = `back-link ${className}`.trim();
  const content = <><Icon name="arrow-left" size={18} /><span>{children}</span></>;
  return to
    ? <Link className={classes} to={to}>{content}</Link>
    : <button className={classes} type="button" onClick={onClick}>{content}</button>;
}

// Envuelve el contenido de una pantalla y repite el regreso arriba y abajo.
export function WithBack({ to, onClick, label, children }) {
  return <>
    <div className="back-row back-row--top"><BackLink to={to} onClick={onClick}>{label}</BackLink></div>
    {children}
    <div className="back-row back-row--bottom"><BackLink to={to} onClick={onClick}>{label}</BackLink></div>
  </>;
}
