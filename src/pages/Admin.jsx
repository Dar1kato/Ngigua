/* Aquí se construye la pagina de Admin.

Los componentes que se ocupen para esta pagina deben crearse en /components/«NombreDelComponente»/NombreDelComponente.jsx.

El estilo de esta página se debe modificar en /styles/Admin.css.
*/
import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { cerrarSesion } from '../logic/auth'
import { agregarPalabra, editarPalabra, eliminarPalabra } from '../logic/palabras'
import { cargarPropuestas, eliminarPropuesta } from '../logic/propuestas'
import BarraLateralAdmin from '../components/admin/BarraLateralAdmin'
import PanelDiccionario from '../components/admin/PanelDiccionario'
import PanelEstadisticas from '../components/admin/PanelEstadisticas'
import PanelPropuestas from '../components/admin/PanelPropuestas'
import FormularioPalabra from '../components/admin/FormularioPalabra'
import '../styles/Admin.css'

// Para agregar otro botón a la barra lateral, agrega un objeto aquí
// y una línea más en el return.
const SECCIONES = [
  { id: 'diccionario', nombre: 'Diccionario' },
  { id: 'propuestas', nombre: 'Propuestas' },
  { id: 'oral', nombre: 'Diccionario oral' },
  { id: 'estadisticas', nombre: 'Estadísticas (Consultas hechas)' },
]

const coincide = (texto, busqueda) =>
  (texto ?? '').toLowerCase().includes(busqueda.trim().toLowerCase())

// palabras y recargar vienen de App.jsx, así el glosario y el traductor
// se actualizan en cuanto el admin guarda un cambio.
export default function Admin({ palabras = [], recargar }) {
  const navigate = useNavigate()
  const [seccion, setSeccion] = useState('diccionario')
  const [filtro, setFiltro] = useState({ es: '', ng: '' })
  const [formulario, setFormulario] = useState(null) // null = cerrado | { palabra: null | objeto }
  const [propuestas, setPropuestas] = useState([])
  const [cargandoPropuestas, setCargandoPropuestas] = useState(true)
  const [guardando, setGuardando] = useState(false)
  const [mensaje, setMensaje] = useState('')
  const [error, setError] = useState('')

    // Propuestas que los usuarios enviaron desde el vocabulario
  useEffect(() => {
    let activo = true
    cargarPropuestas()
      .then((datos) => { if (activo) setPropuestas(datos) })
      .catch((err) => {
        console.error(err)
        if (activo) setError('No se pudieron cargar las propuestas.')
      })
      .finally(() => { if (activo) setCargandoPropuestas(false) })
    return () => { activo = false }
  }, [])

  async function recargarPropuestas() {
    try {
      setPropuestas(await cargarPropuestas())
    } catch (err) {
      console.error(err)
      setError('No se pudieron actualizar las propuestas.')
    }
  }


  async function salir() {
    await cerrarSesion()
    navigate('/login')
  }

  const visibles = palabras.filter(
    (p) => coincide(p.es, filtro.es) && coincide(p.ng, filtro.ng)
  )

  function abrirFormulario(palabra = null) {
    setMensaje('')
    setError('')
    setFormulario({ palabra })
  }

    async function guardar(datos) {
    setError('')
    setGuardando(true)
    try {
      if (formulario.palabra) {
        await editarPalabra(formulario.palabra.docId, datos)
        setMensaje('Palabra actualizada.')
      } else {
        await agregarPalabra(datos)
        setMensaje('Palabra agregada.')

        // Si venía de una propuesta, ya está atendida: se quita de la lista.
        if (formulario.propuesta) {
          try {
            await eliminarPropuesta(formulario.propuesta.docId)
            setMensaje('Propuesta aprobada: la palabra ya está en el vocabulario.')
          } catch (err) {
            console.error(err)
            setMensaje('Palabra agregada, pero la propuesta sigue en la lista. Recházala para quitarla.')
          }
          await recargarPropuestas()
        }
      }
      await recargar?.()
      setFormulario(null)
    } catch (err) {
      console.error(err)
      setError('No se pudo guardar. Verifica tus permisos de admin.')
    } finally {
      setGuardando(false)
    }
  }

  async function eliminar(palabra) {
    const confirmar = window.confirm(`¿Seguro que quieres eliminar "${palabra.es}" (${palabra.ng})?`)
    if (!confirmar) return

    setMensaje('')
    setError('')
    try {
      await eliminarPalabra(palabra.docId)
      await recargar?.()
      setMensaje('Palabra eliminada.')
    } catch (err) {
      console.error(err)
      setError('No se pudo eliminar la palabra.')
    }
  }

    async function rechazarPropuesta(propuesta) {
    const confirmar = window.confirm(`¿Rechazar la propuesta "${propuesta.es}" → "${propuesta.ng}"?`)
    if (!confirmar) return

    setMensaje('')
    setError('')
    try {
      await eliminarPropuesta(propuesta.docId)
      await recargarPropuestas()
      setMensaje('Propuesta rechazada.')
    } catch (err) {
      console.error(err)
      setError('No se pudo rechazar la propuesta.')
    }
  }

  // El botón "Propuestas" muestra cuántas hay pendientes
  const secciones = SECCIONES.map((s) =>
    s.id === 'propuestas' && propuestas.length
      ? { ...s, nombre: `Propuestas (${propuestas.length})` }
      : s
  )


  return (
    <main className="admin">
      <BarraLateralAdmin
        secciones={SECCIONES}
        activa={seccion}
        onSeleccionar={setSeccion}
        onSalir={salir}
      />

      <section className="admin__contenido">
        {mensaje && <p role="status" className="admin__mensaje">{mensaje}</p>}
        {error && !formulario && <p role="alert" className="admin__error">{error}</p>}

        {seccion === 'diccionario' && (
          <PanelDiccionario
            palabras={visibles}
            onBuscar={setFiltro}
            onAgregar={() => abrirFormulario()}
            onModificar={(palabra) => abrirFormulario(palabra)}
            onEliminar={eliminar}
          />
        )}

        {seccion === 'oral' && (
          // TODO: sección completa pendiente (diccionario con audios)
          <p className="admin__pendiente">Diccionario oral: pendiente de construir.</p>
        )}

        {seccion === 'estadisticas' && <PanelEstadisticas totalPalabras={palabras.length} />}

        {seccion === 'propuestas' && (
          <PanelPropuestas
            propuestas={propuestas}
            cargando={cargandoPropuestas}
            onAprobar={(propuesta) => abrirFormulario(null, propuesta)}
            onRechazar={rechazarPropuesta}
          />
        )}

      </section>

      {formulario && (
        <FormularioPalabra
          palabra={formulario.palabra}
          inicial={formulario.propuesta}
          guardando={guardando}
          error={error}
          onGuardar={guardar}
          onCancelar={() => setFormulario(null)}
        />
      )}
    </main>
  )
}
