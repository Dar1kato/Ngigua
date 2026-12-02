/* Página de selección de juegos. Las rutas y la lógica de los juegos no cambian. */
import { Link } from 'react-router-dom'
import '../styles/styles.css'
import '../styles/Juegos.css'

function PortadaMemorama() {
  return (
    <svg viewBox="0 0 440 220" aria-hidden="true" focusable="false">
      <g className="ng-juegos-memo-izquierda" transform="translate(125 110) rotate(-12)">
        <rect x="-48" y="-66" width="96" height="132" rx="12" fill="#263629" stroke="#839478" strokeWidth="1.5" />
        <rect x="-40" y="-58" width="80" height="116" rx="8" fill="none" stroke="#ddc08b" strokeOpacity=".35" />
        <path d="M0 -24 24 0 0 24 -24 0Z M0 -13 13 0 0 13 -13 0Z" fill="none" stroke="#ddc08b" strokeWidth="2" />
      </g>
      <g className="ng-juegos-memo-centro" transform="translate(220 106)">
        <rect x="-48" y="-66" width="96" height="132" rx="12" fill="#e3d2ad" stroke="#f0e8d8" strokeWidth="1.5" />
        <rect x="-40" y="-58" width="80" height="116" rx="8" fill="none" stroke="#a69776" />
        <path d="M0 -27 22 -5 0 17 -22 -5Z" fill="#52694a" />
        <path d="M-18 36 H18" stroke="#6f765e" strokeWidth="3" strokeLinecap="round" />
      </g>
      <g className="ng-juegos-memo-derecha" transform="translate(315 110) rotate(12)">
        <rect x="-48" y="-66" width="96" height="132" rx="12" fill="#e3d2ad" stroke="#f0e8d8" strokeWidth="1.5" />
        <rect x="-40" y="-58" width="80" height="116" rx="8" fill="none" stroke="#a69776" />
        <path d="M0 -27 22 -5 0 17 -22 -5Z" fill="#52694a" />
        <path d="M-18 36 H18" stroke="#6f765e" strokeWidth="3" strokeLinecap="round" />
      </g>
      <g transform="translate(361 163)">
        <circle r="16" fill="#b9d3a4" stroke="#263629" strokeWidth="3" />
        <path d="m-6 0 4 4 8 -9" fill="none" stroke="#263629" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    </svg>
  )
}

function PortadaAhorcado() {
  return (
    <svg viewBox="0 0 440 220" aria-hidden="true" focusable="false">
      <g fill="none" strokeLinecap="round" strokeLinejoin="round">
        <path d="M55 180H185 M77 180V39H177V65 M77 73 111 39" stroke="#ddc08b" strokeWidth="4" />
        <circle cx="177" cy="82" r="17" stroke="#e3d2ad" strokeWidth="3.5" />
        <path d="M177 99V139 M177 112 153 128 M177 112 201 128" stroke="#e3d2ad" strokeWidth="3.5" />
        <path d="M177 139 159 163 M177 139 195 163" stroke="#e3d2ad" strokeOpacity=".38" strokeWidth="3" strokeDasharray="5 6" />
      </g>
      <g transform="translate(229 75)" fontFamily="inherit" textAnchor="middle">
        <rect width="43" height="52" rx="7" fill="#ddc08b" />
        <rect x="50" width="43" height="52" rx="7" fill="#263629" stroke="#839478" />
        <rect x="100" width="43" height="52" rx="7" fill="#263629" stroke="#839478" />
        <text x="21.5" y="34" fontSize="24" fontWeight="600" fill="#263629">N</text>
        <path d="M61 36H82 M111 36H132" stroke="#ddc08b" strokeWidth="2" strokeLinecap="round" />
        <path d="M5 69H138" stroke="#839478" strokeOpacity=".4" />
        <g fill="#d2cbb5" fontSize="13">
          <text x="22" y="92">A</text><text x="72" y="92">E</text><text x="122" y="92">I</text>
        </g>
      </g>
    </svg>
  )
}

const juegos = [
  {
    nombre: 'Memorama',
    detalle: 'Relaciona palabras en ngigua con sus imágenes y encuentra las parejas.',
    ruta: '/juegos/memorama',
    portada: PortadaMemorama,
  },
  {
    nombre: 'Ahorcado',
    detalle: 'Descubre la palabra en ngigua seleccionando las letras correctas.',
    ruta: '/juegos/ahorcado',
    portada: PortadaAhorcado,
  },
]

export default function Juegos() {
  return (
    <main className="ng-juegos" aria-labelledby="ng-juegos-titulo">
      <header className="ng-juegos-encabezado">
        <h1 id="ng-juegos-titulo">Juegos</h1>
        <p>Explora la lengua ngigua y fortalece tu vocabulario mientras juegas.</p>
      </header>

      <div className="ng-juegos-grid">
        {juegos.map(({ nombre, detalle, ruta, portada: Portada }) => (
          <article className="ng-juego-tarjeta" key={ruta}>
            <div className="ng-juego-portada">
              <Portada />
            </div>
            <div className="ng-juego-contenido">
              <h2>{nombre}</h2>
              <p>{detalle}</p>
              <Link className="ng-juego-enlace" to={ruta} aria-label={`Jugar ${nombre}`}>
                Jugar <span aria-hidden="true"></span>
              </Link>
            </div>
          </article>
        ))}
      </div>
    </main>
  )
}
