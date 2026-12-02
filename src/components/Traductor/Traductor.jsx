import { useState, useEffect } from 'react';
import { buscarPalabra } from '../../logic/traductor';
import { obtenerUrlStorage } from '../../logic/storage';

export function Traductor({ palabras = [] }) {
  const [busqueda, setBusqueda] = useState('');
  const [resultado, setResultado] = useState(null);
  const [noEncontrado, setNoEncontrado] = useState(false);
  const [urlImagen, setUrlImagen] = useState('');
  const [urlAudio, setUrlAudio] = useState('');
  const [cargandoMedia, setCargandoMedia] = useState(false);

  const buscarTraduccion = () => {
    if (!busqueda.trim()) {
      setResultado(null);
      setNoEncontrado(false);
      return;
    }

    const palabraEncontrada = buscarPalabra(busqueda, palabras, 'es-ng');

    if (palabraEncontrada) {
      setResultado(palabraEncontrada);
      setNoEncontrado(false);
    } else {
      setResultado(null);
      setNoEncontrado(true);
    }
  };

  useEffect(() => {
    let activo = true;

    async function cargarMultimedia() {
      if (!resultado) {
        setUrlImagen('');
        setUrlAudio('');
        return;
      }

      setCargandoMedia(true);
      const [imgUrl, audioUrl] = await Promise.all([
        obtenerUrlStorage(resultado.imagen),
        obtenerUrlStorage(resultado.audio),
      ]);

      if (activo) {
        setUrlImagen(imgUrl);
        setUrlAudio(audioUrl);
        setCargandoMedia(false);
      }
    }

    cargarMultimedia();
    return () => {
      activo = false;
    };
  }, [resultado]);

  return (
    <div style={{ textAlign: 'center', margin: '20px auto', maxWidth: '480px' }}>
      <h2>Traductor</h2>

      <div
        style={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          gap: '10px',
          marginBottom: '20px',
        }}
      >
        <label htmlFor="input-traductor">Español:</label>
        <input
          id="input-traductor"
          type="text"
          value={busqueda}
          onChange={(e) => setBusqueda(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && buscarTraduccion()}
          placeholder="Escribe para traducir..."
          style={{ padding: '6px 10px' }}
        />
        <button
          onClick={buscarTraduccion}
          style={{ padding: '6px 15px', cursor: 'pointer' }}
        >
          Buscar
        </button>
      </div>

      {noEncontrado && (
        <p style={{ fontSize: '1.1rem', color: '#c0392b' }}>
          Palabra no encontrada
        </p>
      )}

      {!resultado && !noEncontrado && (
        <div style={{ fontSize: '1.2rem' }}>
          <p>
            Ngigua: <strong>---</strong>
          </p>
        </div>
      )}

      {resultado && (
        <div
          style={{
            border: '1px solid #e0e0e0',
            borderRadius: '10px',
            padding: '16px',
            backgroundColor: '#fafafa',
          }}
        >
          <p style={{ fontSize: '1.3rem', margin: '0 0 6px 0' }}>
            Ngigua: <strong>{resultado.ng}</strong>
          </p>

          {resultado.categoria && (
            <p style={{ fontSize: '0.9rem', color: '#666', margin: '0 0 12px 0' }}>
              Categoría: {resultado.categoria}
            </p>
          )}

          {cargandoMedia ? (
            <p style={{ fontSize: '0.9rem', color: '#888' }}>Cargando imagen...</p>
          ) : urlImagen ? (
            <img
              src={urlImagen}
              alt={resultado.es}
              style={{
                maxWidth: '100%',
                maxHeight: '240px',
                objectFit: 'contain',
                borderRadius: '8px',
                marginBottom: urlAudio ? '12px' : '0',
              }}
            />
          ) : (
            <p style={{ fontSize: '0.9rem', color: '#888' }}>Sin imagen disponible</p>
          )}

          {urlAudio && (
            <div style={{ marginTop: '8px' }}>
              <audio controls src={urlAudio} style={{ width: '100%' }} />
            </div>
          )}
        </div>
      )}
    </div>
  );
}