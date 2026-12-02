import { useState } from 'react'
import { enviarPropuesta, validarPropuesta, LIMITE_PROPUESTA } from '../../logic/propuestas'

// Ventana para proponer una palabra nueva. Se dibuja FUERA de <section.ng-glosario>
// (ver Tabla.jsx) porque esa sección usa animación y desenfoque, y eso rompe
// el position: fixed de cualquier ventana que esté dentro de ella.
export default function FormularioPropuesta({ onCerrar }) {
  const [es, setEs] = useState('')
  const [ng, setNg] = useState('')
  const [estado, setEstado] = useState('editando') // editando | enviando | enviada
  const [error, setError] = useState('')

  async function enviar(e) {
    e.preventDefault()

    const problema = validarPropuesta({ es, ng })
    if (problema) {
      setError(problema)
      return
    }

    setError('')
    setEstado('enviando')
    try {
      await enviarPropuesta({ es, ng })
      setEstado('enviada')
    } catch (err) {
      console.error(err)
      setError('No se pudo enviar tu propuesta. Inténtalo de nuevo en unos minutos.')
      setEstado('editando')
    }
  }

  return (
    <div
      className="ng-propuesta-fondo"
      onKeyDown={(e) => e.key === 'Escape' && onCerrar()}
      onClick={(e) => e.target === e.currentTarget && onCerrar()}
    >
      <div
        className="ng-propuesta"
        role="dialog"
        aria-modal="true"
        aria-labelledby="ng-propuesta-titulo"
      >
        {estado === 'enviada' ? (
          <>
            <h2 id="ng-propuesta-titulo">¡Gracias por tu propuesta!</h2>
            <p className="ng-propuesta-texto" role="status">
              Un administrador la revisará y, si corresponde, la agregará al vocabulario.
            </p>
            <div className="ng-propuesta-acciones">
              <button type="button" className="ng-propuesta-principal" onClick={onCerrar} autoFocus>
                Cerrar
              </button>
            </div>
          </>
        ) : (
          <form onSubmit={enviar} noValidate>
            <h2 id="ng-propuesta-titulo">Tengo una propuesta</h2>
            <p className="ng-propuesta-texto">
              Propón una palabra nueva para el vocabulario. Un administrador la revisará antes de publicarla.
            </p>

            <label>
              Palabra en español
              <input
                value={es}
                onChange={(e) => setEs(e.target.value)}
                placeholder="ej. casa"
                maxLength={LIMITE_PROPUESTA}
                autoComplete="off"
                autoFocus
              />
            </label>
            <label>
              Equivalente en ngigua
              <input
                value={ng}
                onChange={(e) => setNg(e.target.value)}
                placeholder="ej. nchia"
                maxLength={LIMITE_PROPUESTA}
                autoComplete="off"
              />
            </label>

            {error && <p role="alert" className="ng-propuesta-error">{error}</p>}

            <div className="ng-propuesta-acciones">
              <button type="button" className="ng-propuesta-secundario" onClick={onCerrar}>
                Cancelar
              </button>
              <button type="submit" className="ng-propuesta-principal" disabled={estado === 'enviando'}>
                {estado === 'enviando' ? 'Enviando...' : 'Enviar propuesta'}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  )
}