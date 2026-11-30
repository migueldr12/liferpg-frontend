import React from 'react';
import { PixelMascot } from '../../../shared/components/PixelMascot';
import { mascotFor } from '../../../shared/assets/demoParty';
import { useMyMascot } from '../../../shared/components/MyMascot';
// Avatar de un integrante de la party: su mascota sobre su color.
export default function Avatar({ person, size = 36, mood }) {
  const mine = useMyMascot();
  // "Tú" siempre con tu mascota real; los demás, con la especie que envía la API.
  const isMe = person.isMe || (mine.userId && person.id === mine.userId);
  const mascot = isMe && mine.mascot ? { ...mine.mascot, acc: '', mood: 'happy' } : mascotFor(person);
  return (
    <span
      className={`m12-avatar m12-avatar--${person.id ?? 'dragon'}`}
      style={{ width: size, height: size }}
    >
      <PixelMascot {...mascot} mood={mood ?? mascot.mood} width="88%" height="84%" />
    </span>
  );
}
