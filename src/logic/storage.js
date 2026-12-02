import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import { storage } from '../firebase';

function convertirJpgAWebp(archivo, maxAncho = 800, calidad = 0.8) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    const urlTemporal = URL.createObjectURL(archivo);

    img.onload = () => {
      URL.revokeObjectURL(urlTemporal);

      const escala = img.width > maxAncho ? maxAncho / img.width : 1;
      const canvas = document.createElement('canvas');
      canvas.width = Math.round(img.width * escala);
      canvas.height = Math.round(img.height * escala);

      const ctx = canvas.getContext('2d');
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

      canvas.toBlob(
        (blob) => {
          if (!blob) {
            reject(new Error('No se pudo convertir la imagen a WebP'));
            return;
          }
          resolve(blob);
        },
        'image/webp',
        calidad
      );
    };

    img.onerror = (err) => {
      URL.revokeObjectURL(urlTemporal);
      reject(err);
    };

    img.src = urlTemporal;
  });
}

export async function subirArchivo(archivo, carpeta = 'img') {
  if (!archivo) return '';

  const nombreBase = archivo.name
    .toLowerCase()
    .trim()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/\.[^.]+$/, '')
    .replace(/[^a-z0-9_-]+/g, '_')
    .replace(/^_+|_+$/g, '') || 'imagen';

  let extension = archivo.name.split('.').pop().toLowerCase();
  let cuerpoSubida = archivo;
  const metadata = { cacheControl: 'public, max-age=31536000' };

  const esImagen = archivo.type.startsWith('image/') || /\.(jpe?g|png|webp)$/i.test(archivo.name);
  if (esImagen && archivo.type !== 'image/webp') {
    cuerpoSubida = await convertirJpgAWebp(archivo);
    extension = 'webp';
    metadata.contentType = 'image/webp';
  }

  const ruta = `${carpeta}/${Date.now()}_${nombreBase}.${extension}`;
  const archivoRef = ref(storage, ruta);

  await uploadBytes(archivoRef, cuerpoSubida, metadata);
  return await getDownloadURL(archivoRef);
}
export async function obtenerUrlStorage(rutaOUrl) {
  if (!rutaOUrl || !String(rutaOUrl).trim()) return '';

  const valor = String(rutaOUrl).trim();
  if (/^(https?:\/\/|\/)/i.test(valor)) {
    return valor;
  }

  try {
    const archivoRef = ref(storage, valor);
    return await getDownloadURL(archivoRef);
  } catch (error) {
    console.error('Error al obtener archivo de Firebase Storage:', valor, error);
    return '';
  }
}
