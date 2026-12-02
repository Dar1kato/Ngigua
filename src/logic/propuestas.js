import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDocs,
  orderBy,
  query,
  serverTimestamp,
} from 'firebase/firestore'
import { db } from '../firebase'

// Propuestas de palabras nuevas enviadas por los usuarios desde el vocabulario.
// Cualquiera puede ENVIAR una; solo un admin puede leerlas, aprobarlas o rechazarlas
// (eso lo controlan las reglas de Firestore, no este archivo).

const NOMBRE_COLECCION = 'propuestas'
export const LIMITE_PROPUESTA = 60

// Devuelve un mensaje de error, o '' si la propuesta es válida.
export function validarPropuesta({ es = '', ng = '' }) {
  const palabraEs = es.trim()
  const palabraNg = ng.trim()

  if (!palabraEs || !palabraNg) {
    return 'Escribe la palabra en español y su equivalente en ngigua.'
  }
  if (palabraEs.length > LIMITE_PROPUESTA || palabraNg.length > LIMITE_PROPUESTA) {
    return `Cada palabra puede tener máximo ${LIMITE_PROPUESTA} caracteres.`
  }
  return ''
}

export async function enviarPropuesta({ es, ng }) {
  const problema = validarPropuesta({ es, ng })
  if (problema) throw new Error(problema)

  await addDoc(collection(db, NOMBRE_COLECCION), {
    es: es.trim(),
    ng: ng.trim(),
    fecha: serverTimestamp(),
  })
}

export async function cargarPropuestas() {
  const snap = await getDocs(
    query(collection(db, NOMBRE_COLECCION), orderBy('fecha', 'desc'))
  )

  return snap.docs.map((d) => {
    const propuesta = d.data()
    return {
      docId: d.id,
      es: propuesta.es,
      ng: propuesta.ng,
      fecha: propuesta.fecha?.toDate?.() ?? null,
    }
  })
}

export async function eliminarPropuesta(docId) {
  await deleteDoc(doc(db, NOMBRE_COLECCION, docId))
}