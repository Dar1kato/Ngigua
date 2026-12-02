const normalizarTexto = (texto = '') =>
  String(texto)
    .toLowerCase()
    .trim()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');

// Busca y devuelve el objeto completo de la palabra (incluye imagen, audio y categoría)
export function buscarPalabra(palabra, palabras = [], direccion = 'es-ng') {
  const busqueda = normalizarTexto(palabra);
  if (!busqueda) return null;

  const campo = direccion === 'ng-es' ? 'ng' : 'es';

  return (
    palabras.find((item) => normalizarTexto(item[campo]) === busqueda) || null
  );
}

// Traduce de Español (item.es) -> Ngigua (item.ng)
export function getTraduccionNgigua(palabra, palabras = []) {
  const encontrado = buscarPalabra(palabra, palabras, 'es-ng');
  return encontrado ? encontrado.ng : 'No encontrado';
}

// Traduce de Ngigua (item.ng) -> Español (item.es)
export function getTraduccionEspañol(palabra, palabras = []) {
  const encontrado = buscarPalabra(palabra, palabras, 'ng-es');
  return encontrado ? encontrado.es : 'No encontrado';
}