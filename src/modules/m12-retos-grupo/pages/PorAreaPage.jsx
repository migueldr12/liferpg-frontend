import { EmptyState, Hint } from '../../../shared/components/EmptyState';
import Avatar from '../components/Avatar';
import { PixelMascot } from '../../../shared/components/PixelMascot';
import { mascotFor } from '../../../shared/assets/demoParty';
import { ME } from '../api/retosApi';
import { AREAS, areaMeta } from '../hooks/useRetos';
import { useActividadArea } from '../hooks/useActividadArea';
import '../components/retos.css';

// 12.3 Filtros de actividad grupal (RF039)
export default function PorAreaPage() {
  const vm = useActividadArea();
  const meta = areaMeta(vm.area);

  return (
    <div className="m12">

      {vm.error && <EmptyState compact kind="error" title="No pudimos cargar el ranking" action={{ label: 'Reintentar', onClick: () => window.location.reload() }}>{vm.error}</EmptyState>}
      {vm.loading && !vm.error && <EmptyState compact kind="loading" title="Calculando el ranking…">Sumamos el avance semanal de tu party en esta área.</EmptyState>}

      <div className="m12-grid-area">
        <section>
          {/* Filtro por área (RDF125) */}
          <div className="m12-tabs chicas m12-filtro" role="tablist">
            {AREAS.map((a) => (
              <button key={a.key} role="tab" aria-selected={vm.area === a.key}
                className={vm.area === a.key ? 'm12-tab activo' : 'm12-tab'} onClick={() => vm.setArea(a.key)}>
                {a.label}
              </button>
            ))}
          </div>

          {/* Ranking semanal (RDF124) */}
          <ol className="m12-ranking" aria-busy={vm.loading}>
            {vm.ranking.map((p) => (
              <li key={p.id} className={p.position === 1 ? 'primero' : p.isMe ? 'yo' : ''}>
                <span className="m12-pos titulo-pixel">{p.position}</span>
                <Avatar person={p} />
                <strong>{p.isMe ? `Tú (${p.fullName ?? ME.fullName})` : p.name}</strong>
                <span className="m12-barra pixel"><span style={{ width: `${(p.points / vm.max) * 100}%`, background: meta.color }} /></span>
                <b className="titulo-pixel">{p.points}/100</b>
              </li>
            ))}
          </ol>
          {!vm.loading && !vm.error && vm.ranking.length === 0 && <EmptyState icon="friends" title="Aún no hay a quién comparar"
            action={{ label: 'Agregar amigo', to: '/lite/amigos/party?agregar=1' }}>El ranking se arma con el avance semanal de tu party. Agrega amigos con su código y verás quién destaca en cada área.</EmptyState>}
          {!vm.loading && vm.ranking.length === 1 && vm.ranking[0].isMe && <Hint>Solo apareces tú. Agrega amigos para competir en esta área.</Hint>}
        </section>

        {/* Referente del área */}
        {vm.leader && (
          <aside className="m12-referente">
            <span className="m12-insignia">Referente en {meta.label}</span>
            <div className="m12-escena">
              <PixelMascot {...mascotFor(vm.leader)} mood="joy" scene="forest" label={`Mascota de ${vm.leader.name} en el bosque`} />
            </div>
            <div className="m12-referente-pie">
              <div className="m12-detalle-head">
                <strong className="titulo-pixel">{vm.leader.name}</strong>
                <b className="m12-oro">{vm.leader.points}/100</b>
              </div>
              {vm.notice && <p className="m12-notice">{vm.notice}</p>}
              <button className="m12-btn-primario" onClick={vm.congratulate}>Felicitar con sticker</button>
            </div>
          </aside>
        )}
      </div>
    </div>
  );
}
