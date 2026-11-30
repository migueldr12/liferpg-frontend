import React, { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Icon } from '../../../shared/components/Icon';
import { EmptyState, Hint } from '../../../shared/components/EmptyState';
import { BackLink } from '../../../shared/components/BackLink';
import { CompanionSheet } from '../components/CompanionSheet';
import { MiCodigoCard } from '../components/MiCodigoCard';
import { AgregarAmigoForm } from '../components/AgregarAmigoForm';
import { usePerfilEspejo } from '../hooks/usePerfilEspejo';
import { useAmistad } from '../hooks/useAmistad';
import '../components/visualizador.css';

const number = new Intl.NumberFormat('es-MX');
const BACK_TO_PARTY = '/lite/amigos/party';

// Sin :friendId es TU perfil (pantalla principal del perfil lite); con :friendId es la ficha de un amigo.
export default function PerfilEspejoPage() {
  const { friendId } = useParams();
  const own = !friendId;
  const { perfil, loading, error, retry } = usePerfilEspejo(friendId);

  if (loading) return <div className="m07">
    <EmptyState kind="loading" title={own ? 'Cargando tu perfil…' : 'Cargando la ficha de tu amigo…'}>
      {own ? 'Estamos trayendo tu mascota, tus puntos y tu código de amistad.' : 'Estamos trayendo su mascota, sus puntos y su racha.'}
    </EmptyState>
  </div>;
  if (error || !perfil) return <section className="m07 m07-profile-state">
    <EmptyState kind="error" title={error?.status === 404 ? 'No encontramos este perfil' : 'No se pudo cargar la ficha'}
      action={{ label: 'Reintentar', onClick: retry }} secondary={own ? undefined : { label: 'Volver a Amigos', to: BACK_TO_PARTY }}>
      {error?.status === 404 ? 'Puede que esta persona ya no esté en tu party.' : 'Revisa tu conexión y vuelve a intentarlo.'}
    </EmptyState>
  </section>;

  return own ? <OwnProfile perfil={perfil} retry={retry} /> : <FriendProfile perfil={perfil} retry={retry} />;
}

function sheetParts(perfil, own) {
  const name = perfil.nombre || 'Jugador';
  const pet = perfil.mascota;
  const stats = [
    ['Experiencia', perfil.xp != null ? `${number.format(perfil.xp)} XP` : null],
    ['XP para el próximo nivel', perfil.nextLevelXp != null ? `${number.format(perfil.nextLevelXp)} XP` : null],
    ['Mejor racha', perfil.racha?.mejor != null ? `${number.format(perfil.racha.mejor)} ${perfil.racha.mejor === 1 ? 'día' : 'días'}` : null],
  ].filter(([, value]) => value != null);
  const sheet = { expanded: true, name, alias: perfil.alias, level: perfil.nivel, streak: perfil.racha?.actual, points: perfil.estadisticas,
    caption: own ? 'Tu ficha de aventura' : 'Solo lectura',
    mascot: pet ? { pet: pet.especie, color: pet.color, name: pet.nombre, title: pet.titulo, equipped: pet.equipped ?? perfil.ropaEquipada } : null };
  return { sheet, stats };
}

function Record({ perfil, stats }) {
  if (!(stats.length > 0 || perfil.ropaEquipada)) return null;
  return <section className="m07-panel companion-profile__record" aria-label="Trayectoria y equipamiento">
    <h2><Icon name="flag" size={20} /> Trayectoria</h2>
    {stats.length > 0 && <dl>{stats.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>}
    {perfil.ropaEquipada && <div className="companion-profile__wardrobe"><h3>Accesorios equipados</h3>
      {perfil.ropaEquipada.length ? <ul>{perfil.ropaEquipada.map((item, index) => <li key={`${item}-${index}`}>{item}</li>)}</ul> : <p>Aún no tienes accesorios equipados. Se equipan desde la app móvil.</p>}</div>}
  </section>;
}

function OwnProfile({ perfil, retry }) {
  const { codigo, loading, error, retry: retryCode, agregar } = useAmistad();
  const [adding, setAdding] = useState(false);
  const { sheet, stats } = sheetParts(perfil, true);
  return <div className="m07 m07-profile-grid">
    <div className="m07-profile-col m07-profile-col--main">
    <CompanionSheet {...sheet}>
      {perfil.incompleto && <div className="companion-profile__since" role="status">Parte de tu ficha no está disponible. <button className="folio-action" type="button" onClick={retry}>Volver a cargar</button></div>}
      <footer className="companion-profile__links">
        <Link className="folio-action" to="/lite/diario"><Icon name="book" size={18} /> Ver mi diario</Link>
        <Link className="folio-action" to="/lite/progreso/racha"><Icon name="flame" size={18} /> Ver mi racha</Link>
      </footer>
    </CompanionSheet>
    <Record perfil={perfil} stats={stats} />
    </div>

    <div className="m07-profile-col m07-profile-col--side">
      <MiCodigoCard codigo={codigo} loading={loading} error={error} onRetry={retryCode} />
      <section className="m07-panel" aria-labelledby="zona-amigos">
        <h2 id="zona-amigos"><Icon name="friends" size={20} /> Tus amigos</h2>
        {!adding && <Hint>Agrega a un amigo con su código para ver su progreso, mandarle regalos y animarlo con stickers.</Hint>}
        <div className="m07-friend-zone__actions">
          {!adding && <AgregarAmigoForm open={false} onOpen={() => setAdding(true)} />}
          <Link className="folio-action" to="/lite/amigos/party"><Icon name="friends" size={18} /> Ver mi party</Link>
        </div>
      </section>
      {adding && <AgregarAmigoForm open onClose={() => setAdding(false)} onAdd={agregar} />}
    </div>
  </div>;
}

function FriendProfile({ perfil, retry }) {
  const { sheet, stats } = sheetParts(perfil, false);
  return <div className="m07 companion-profile">
    <div className="back-row back-row--top"><BackLink to={BACK_TO_PARTY}>Volver a Amigos</BackLink></div>
    <CompanionSheet {...sheet}>
      {perfil.amigosDesde && <p className="companion-profile__since"><Icon name="calendar" size={16} /> En tu party desde {perfil.amigosDesde}.</p>}
      {perfil.incompleto && <div className="companion-profile__since" role="status">Parte de su ficha no está disponible. <button className="folio-action" type="button" onClick={retry}>Volver a cargar</button></div>}
      <footer className="companion-profile__links">
        <Link className="folio-action" to="/lite/botin/cofre"><Icon name="gift" size={18} /> Ir a regalos</Link>
        <Link className="folio-action" to="/lite/animo/stickers"><Icon name="heart" size={18} /> Ir a stickers</Link>
      </footer>
    </CompanionSheet>
    <Record perfil={perfil} stats={stats} />
    <div className="back-row back-row--bottom"><BackLink to={BACK_TO_PARTY}>Volver a Amigos</BackLink></div>
  </div>;
}
