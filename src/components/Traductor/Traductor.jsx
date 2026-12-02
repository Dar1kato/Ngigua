import { useState } from 'react'
import {
  getTraduccionEspañol,
  getTraduccionNgigua,
} from '../../logic/traductor'
import '../../styles/Traductor.css'


const normalizar = (texto) => typeof texto === 'string'
  ? texto.trim().normalize('NFC').toLowerCase()
  : ''

function obtenerImagen(item) {
  const img = typeof item.img === 'string' ? item.img.trim() : ''
  const base = import.meta.env.BASE_URL

  if (/^https?:\/\//i.test(img)) return img
  if (img.startsWith('/img/')) return `${base}${img.slice(1)}`
  if (img.startsWith('img/')) return `${base}${img}`
  if (img && !img.includes('/') && /\.(jpg|jpeg|png|webp|gif|avif)$/i.test(img)) {
    return `${base}img/${encodeURIComponent(img)}`
  }
  if (img) return null

  const es = typeof item.es === 'string' ? item.es.trim() : ''
  if (!es) return null
  const nombre = es.charAt(0).toUpperCase() + es.slice(1).toLowerCase()
  return `${base}img/${encodeURIComponent(nombre)}.jpg`
}

function PanelVisual({ consulta, coincidencias }) {
  const [errorImagen, setErrorImagen] = useState(false)
  const item = coincidencias.length === 1 ? coincidencias[0] : null
  const imagen = item ? obtenerImagen(item) : null
  const mostrarImagen = imagen && !errorImagen
  const mensaje = !consulta
    ? 'Esperando traducción'
    : coincidencias.length > 1
      ? 'Hay varias coincidencias'
      : !item
        ? 'Sin representación visual'
        : 'Imagen no disponible'
  const detalle = !consulta
    ? ''
    : coincidencias.length > 1
      ? 'No se puede asociar una única imagen con seguridad.'
      : !item
        ? 'No se encontró una entrada que coincida con la traducción.'
        : 'No se pudo mostrar una imagen para esta palabra.'

  return (
    <aside className="traductor-visual" aria-label="Representación visual" aria-live="polite">
      <h2 className="traductor-visual-titulo">Imagen de la palabra</h2>
      {mostrarImagen ? (
        <figure className="traductor-figura">
          <div className="traductor-marco-imagen">
            <img
              src={imagen}
              alt={`Representación de ${item.es}`}
              onError={() => setErrorImagen(true)}
            />
          </div>
         
        </figure>
      ) : (
        <div className="traductor-visual-vacio">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
            strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"
            aria-hidden="true" focusable="false">
            <rect x="3" y="3" width="18" height="18" rx="3" />
            <circle cx="8.5" cy="8.5" r="1.5" />
            <path d="m3 17 5-5 4 4 3-3 6 6" />
          </svg>
          <strong>{mensaje}</strong>
          <p>{detalle}</p>
        </div>
      )}
    </aside>
  )
}

export function Traductor({ palabras = [] }) {
  const [busqueda, setBusqueda] = useState('')
  const [resultado, setResultado] = useState(null)
  const [consulta, setConsulta] = useState('')
  const [isEspañol, setIsEspañol] = useState(true)

  const traducir = (palabra, desdeEspañol) => (
    desdeEspañol
      ? getTraduccionNgigua(palabra, palabras)
      : getTraduccionEspañol(palabra, palabras)
  )

  const buscarTraduccion = (event) => {
    event.preventDefault()
    setConsulta(busqueda.trim())
    setResultado(busqueda.trim() ? traducir(busqueda, isEspañol) : null)
  }

  const cambiarDireccion = () => {
    const nuevaDireccion = !isEspañol
    setIsEspañol(nuevaDireccion)
    setConsulta(busqueda.trim())
    setResultado(busqueda.trim() ? traducir(busqueda, nuevaDireccion) : null)
  }

  // Asociar la imagen a la búsqueda realizada, no al texto que se está escribiendo.
  // Comprobamos los dos idiomas para evitar imágenes de significados incorrectos.
  const coincidencias = consulta && normalizar(resultado)
    ? palabras.filter(item =>
        normalizar(isEspañol ? item.es : item.ng) === normalizar(consulta) &&
        normalizar(isEspañol ? item.ng : item.es) === normalizar(resultado)
      )
    : []

  return (
    <section className="traductor" aria-label="Traductor ngigua">
      <div className="traductor-principal">
        <p className="traductor-subtitulo">
          Explora las palabras de la lengua ngigua.
        </p>

        <div className="traductor-idiomas">
          <div className="traductor-idioma traductor-origen">
            <span>Idioma de origen</span>
            <strong>{isEspañol ? 'Español' : 'Ngigua'}</strong>
          </div>

          <button
            className="traductor-cambiar"
            type="button"
            onClick={cambiarDireccion}
            aria-label={`Cambiar a ${isEspañol ? 'Ngigua a Español' : 'Español a Ngigua'}`}
            title="Intercambiar idiomas"
          >
            <span aria-hidden="true">⇄</span>
          </button>

          <div className="traductor-idioma traductor-destino">
            <span>Idioma de destino</span>
            <strong>{isEspañol ? 'Ngigua' : 'Español'}</strong>
          </div>
        </div>

        <form className="traductor-formulario" onSubmit={buscarTraduccion}>
          <label className="traductor-etiqueta" htmlFor="traductor-palabra">
            Palabra en {isEspañol ? 'español' : 'ngigua'}
          </label>
          <div className="traductor-busqueda">
            <input
              id="traductor-palabra"
              className="traductor-entrada"
              type="text"
              value={busqueda}
              onChange={(event) => setBusqueda(event.target.value)}
              placeholder="Escribe una palabra..."
            />
            <button className="traductor-buscar" type="submit">Traducir</button>
          </div>
        </form>

        <div className="traductor-resultado" aria-live="polite" aria-atomic="true">
          <span className="traductor-resultado-etiqueta">
            Traducción en {isEspañol ? 'ngigua' : 'español'}
          </span>
          <strong className="traductor-resultado-palabra">{resultado ?? '---'}</strong>
          {resultado == null && (
            <p className="traductor-ayuda">La traducción aparecerá aquí.</p>
          )}
        </div>
      </div>

      <PanelVisual
        key={JSON.stringify([consulta, isEspañol, resultado, coincidencias.map(item => item.img)])}
        consulta={consulta}
        coincidencias={coincidencias}
      />
    </section>
  )
}
