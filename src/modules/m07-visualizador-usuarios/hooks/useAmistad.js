import { useCallback, useEffect, useState } from 'react';
import { agregarAmigo, getMiCodigo } from '../api/amistad.api';

// Tu código personal (fijo) y la acción de agregar amigos con el código de otra persona.
export function useAmistad() {
  const [codigo, setCodigo] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [version, setVersion] = useState(0);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError(null);
    getMiCodigo()
      .then((code) => { if (!cancelled) setCodigo(code); })
      .catch((err) => { if (!cancelled) setError(err); })
      .finally(() => { if (!cancelled) setLoading(false); });
    return () => { cancelled = true; };
  }, [version]);

  const agregar = useCallback((code) => agregarAmigo(code), []);
  const retry = useCallback(() => setVersion((v) => v + 1), []);

  return { codigo, loading, error, retry, agregar };
}
