import React, { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { AmigoCard } from '../components/AmigoCard';
import { AgregarAmigoForm } from '../components/AgregarAmigoForm';
import { EmptyState, Hint } from '../../../shared/components/EmptyState';
import { BackLink } from '../../../shared/components/BackLink';
import { useParty } from '../hooks/useParty';
import { useAmistad } from '../hooks/useAmistad';
import '../components/visualizador.css';

export default function ListaPartyPage() {
  const navigate = useNavigate();
  const [params, setParams] = useSearchParams();
  const { amigos, total, limite, search, setSearch, sortBy, setSortBy, loading, error, eliminarAmigo, reload } = useParty();
  const { agregar } = useAmistad();
  const [confirming, setConfirming] = useState(null);
  const adding = params.get('agregar') === '1';
  const setAdding = (value) => setParams(value ? { agregar: '1' } : {}, { replace: true });

  return (
    <div className="m07">
      <div className="m07-controls-bar">
        <label className="m07-search-label">Buscar amigos
        <input
          type="search"
          className="m07-search-input"
          placeholder="Buscar por alias o nombre"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        /></label>
        <div className="m07-sort-group">
          <span className="m07-label">Ordenar por</span>
          <div className="m07-tabs" role="group" aria-label="Ordenar amigos">
            {['Nivel', 'Racha', 'Actividad'].map((item) => (
              <button
                key={item}
                type="button"
                className={`m07-tab${sortBy === item.toLowerCase() ? ' activo' : ''}`}
                aria-pressed={sortBy === item.toLowerCase()}
                onClick={() => setSortBy(item.toLowerCase())}
              >
                {item}
              </button>
            ))}
          </div>
        </div>
        <span><strong>{total} / {limite}</strong> amigos</span>
        {!adding && <AgregarAmigoForm open={false} onOpen={() => setAdding(true)} />}
      </div>

      {adding && <AgregarAmigoForm open onClose={() => setAdding(false)} onAdd={agregar} onAdded={reload} />}

      {error && <EmptyState kind="error" title="No pudimos cargar tu party" action={{ label: 'Reintentar', onClick: reload }}>{error}. Revisa tu conexión y vuelve a intentarlo.</EmptyState>}
      {loading && !error && <EmptyState kind="loading" title="Cargando tu party…">Estamos buscando a tus amigos y su progreso.</EmptyState>}

      {!loading && !error && (
        <div className="m07-grid-party">
          {amigos.map((amigo) => (
            <AmigoCard
              key={amigo.id}
              {...amigo}
              confirming={confirming === amigo.id}
              onVerPerfil={() => navigate(`/lite/amigos/perfil/${amigo.id}`)}
              onAskRemove={() => setConfirming(amigo.id)}
              onCancelRemove={() => setConfirming(null)}
              onRemove={async () => {
                await eliminarAmigo(amigo.id);
                setConfirming(null);
              }}
            />
          ))}
        </div>
      )}

      {!loading && !error && amigos.length === 0 && (search
        ? <EmptyState icon="search" title={`Nadie coincide con «${search}»`} action={{ label: 'Borrar búsqueda', onClick: () => setSearch('') }}>Prueba con otro nombre o alias.</EmptyState>
        : <EmptyState icon="friends" title="Tu party está vacía" action={{ label: 'Agregar amigo', onClick: () => setAdding(true) }} secondary={{ label: 'Ver mi código', to: '/lite/amigos' }}>
          Escribe el código de un amigo para ver su progreso. Tu propio código está en tu perfil: compártelo para que te agreguen.
        </EmptyState>)}

      {!loading && !error && amigos.length > 0 && <Hint>Toca «Ver perfil» para ver el progreso de un amigo y mandarle regalos o stickers.</Hint>}
      <div className="back-row back-row--bottom"><BackLink to="/lite/amigos">Volver a mi perfil</BackLink></div>
    </div>
  );
}
