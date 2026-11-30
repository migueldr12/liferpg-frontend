import { EmptyState, Hint } from '../../../../shared/components/EmptyState';
import React from 'react';
import LiteLayout from '../../components/lite/LiteShell';
import { useProgressResource } from '../../hooks/useProgressResource';
import { PixelMascot } from '../../../../shared/components/PixelMascot';
import { useMyMascot } from '../../../../shared/components/MyMascot';

export default function ProgresoRachaPage() {
  const { data, loading, error } = useProgressResource('consistencia');
  const { mascot } = useMyMascot();
  return <LiteLayout><section className="panel progress-page">
    {loading && <EmptyState kind="loading" title="Cargando tu racha…">Estamos contando tus días seguidos con actividad.</EmptyState>}
    {error && <EmptyState kind="error" title="No pudimos cargar tu racha" action={{ label: 'Reintentar', onClick: () => window.location.reload() }}>{error}</EmptyState>}
    {data && <>
      <div className="streak-card"><PixelMascot {...(mascot ?? {})} mood="happy" width={100} height={100} label="Tu mascota" /><div><span>Tu racha actual</span><h2>{data.rachaActual} {data.rachaActual === 1 ? 'día' : 'días'}</h2><p>{data.rachaActual ? data.mensaje : 'Puedes comenzar una nueva racha hoy.'}</p></div></div>
      <div className="progress-details"><p><strong>{data.mejorRacha} días</strong><span>Mejor racha</span></p><p><strong>{data.ultimoCheckIn ?? 'Sin registros'}</strong><span>Último registro</span></p></div>
      <Hint>La racha cuenta los días consecutivos con al menos un registro de actividad. Registra algo hoy en la app móvil para no perderla.</Hint>
    </>}
  </section></LiteLayout>;
}
