import { useState } from 'react'
import TablaPalabras from '../TablaPalabras'
import './PanelPropuestas.css'

const formatoFecha = (fecha) =>
  fecha ? new Intl.DateTimeFormat('es-MX', { dateStyle: 'medium' }).format(fecha) : ''

// Reutiliza TablaPalabras: una propuesta tiene la misma forma que una palabra (es, ng, docId).
export function PanelPropuestas({ propuestas = [], cargando = false, onAprobar, onRechazar }) {
  const [seleccionadaId, setSeleccionadaId] = useState(null)

  // Si la propuesta se aprueba o se rechaza, desaparece de la lista y la selección se limpia sola.
  const seleccionada = propuestas.find((p) => p.docId === seleccionadaId) ?? null
  const fecha = seleccionada ? formatoFecha(seleccionada.fecha) : ''

  return (
    <section className="panel-propuestas">
      <div className="panel-propuestas__contador">
        Propuestas pendientes:
        <strong>{propuestas.length}</strong>
      </div>

      <TablaPalabras
        palabras={propuestas}
        seleccionada={seleccionada}
        onSeleccionar={(p) => setSeleccionadaId(p ? p.docId : null)}
        vacio={cargando ? 'Cargando propuestas...' : 'No hay propuestas pendientes.'}
      />

      <div className="panel-propuestas__detalle" aria-live="polite" aria-atomic="true">
        <span className="panel-propuestas__detalle-etiqueta">Propuesta seleccionada</span>
        <strong className="panel-propuestas__detalle-palabra">
          {seleccionada ? `${seleccionada.es} → ${seleccionada.ng}` : '---'}
        </strong>
        <p className="panel-propuestas__detalle-ayuda">
          {seleccionada
            ? `Español → ngigua${fecha ? ` · enviada el ${fecha}` : ''}. Al revisarla se abre el formulario ya llenado para que elijas la categoría.`
            : 'Elige una propuesta de la tabla para revisarla.'}
        </p>
      </div>

      <div className="panel-propuestas__acciones">
        <button type="button" disabled={!seleccionada} onClick={() => onAprobar?.(seleccionada)}>
          Revisar y agregar
        </button>
        <button type="button" disabled={!seleccionada} onClick={() => onRechazar?.(seleccionada)}>
          Rechazar
        </button>
      </div>
    </section>
  )
}