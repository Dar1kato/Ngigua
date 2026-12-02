import { initializeApp, cert } from 'firebase-admin/app';
import { getFirestore } from 'firebase-admin/firestore';
import { getStorage, getDownloadURL } from 'firebase-admin/storage';
import sharp from 'sharp';
import fs from 'fs';
import path from 'path';

const serviceAccount = JSON.parse(fs.readFileSync('./serviceAccountKey.json', 'utf8'));
const CARPETA = './public/img'; // <-- Si están en otra carpeta, cambia solo esta línea

initializeApp({
  credential: cert(serviceAccount),
  storageBucket: 'diccionario-ngigua.firebasestorage.app',
});

const db = getFirestore();
const bucket = getStorage().bucket();

const normalizar = (t) =>
  String(t || '')
    .toLowerCase()
    .trim()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/\s+/g, '_');

// 1. Solo cargamos las palabras de Firestore que AÚN NO tienen imagen
const snap = await db.collection('palabras').get();
const faltantesPorClave = new Map();

snap.forEach((doc) => {
  const d = doc.data();
  if (!d.imagen || String(d.imagen).trim() === '') {
    const clave = normalizar(d.es);
    if (clave && !faltantesPorClave.has(clave)) {
      faltantesPorClave.set(clave, doc);
    }
  }
});

console.log(`Palabras sin imagen en Firestore: ${faltantesPorClave.size}`);

// 2. Buscamos en la carpeta solo archivos que coincidan con esas palabras faltantes
const archivos = fs.readdirSync(CARPETA).filter((f) => /\.(jpe?g|png|webp)$/i.test(f));

let batch = db.batch();
let ops = 0;
let subidas = 0;

for (const archivo of archivos) {
  const base = normalizar(path.parse(archivo).name);
  const docMatch = faltantesPorClave.get(base);

  if (!docMatch) continue; // Si ya tiene imagen o no existe en Firestore, se ignora

  const bufferOriginal = fs.readFileSync(path.join(CARPETA, archivo));
  const bufferWebp = await sharp(bufferOriginal)
    .resize({ width: 800, withoutEnlargement: true })
    .webp({ quality: 80 })
    .toBuffer();

  const destino = `img/${base}.webp`;
  const fileRef = bucket.file(destino);

  await fileRef.save(bufferWebp, {
    metadata: {
      contentType: 'image/webp',
      cacheControl: 'public, max-age=31536000',
    },
  });

  const url = await getDownloadURL(fileRef);
  batch.update(docMatch.ref, { imagen: url });
  ops++;
  subidas++;

  // La quitamos del mapa por si hay un .jpg y un .png con el mismo nombre
  faltantesPorClave.delete(base);

  if (ops === 400) {
    await batch.commit();
    batch = db.batch();
    ops = 0;
  }

  const ahorro = Math.round((1 - bufferWebp.length / bufferOriginal.length) * 100);
  console.log(`  OK ${destino} (-${ahorro}%) -> "${docMatch.data().es}"`);
}

if (ops > 0) await batch.commit();
console.log(`\nListo: ${subidas} imágenes nuevas convertidas a WebP, subidas y enlazadas.`);
console.log(`Palabras que aún quedan sin imagen: ${faltantesPorClave.size}`);
