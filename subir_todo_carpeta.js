import { initializeApp, cert } from 'firebase-admin/app';
import { getFirestore } from 'firebase-admin/firestore';
import { getStorage, getDownloadURL } from 'firebase-admin/storage';
import sharp from 'sharp';
import fs from 'fs';
import path from 'path';

const serviceAccount = JSON.parse(fs.readFileSync('./serviceAccountKey.json', 'utf8'));
const CARPETA = './public/img'; // Cambia a './imag' si tu carpeta se llama imag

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

if (!fs.existsSync(CARPETA)) {
  console.error(`No existe la carpeta: ${CARPETA}`);
  process.exit(1);
}

const snap = await db.collection('palabras').get();
const docsPorClave = new Map();

snap.forEach((doc) => {
  const clave = normalizar(doc.data().es);
  if (clave && !docsPorClave.has(clave)) {
    docsPorClave.set(clave, doc);
  }
});

const archivos = fs.readdirSync(CARPETA).filter((f) => /\.(jpe?g|png|webp)$/i.test(f));

let batch = db.batch();
let ops = 0;
let subidas = 0;
let omitidas = 0;

for (const archivo of archivos) {
  const base = normalizar(path.parse(archivo).name);
  const docMatch = docsPorClave.get(base);

  if (!docMatch) {
    omitidas++;
    console.log(`⚠️ Sin palabra en Firestore: ${archivo}`);
    continue;
  }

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

  if (ops === 400) {
    await batch.commit();
    batch = db.batch();
    ops = 0;
  }

  console.log(`  OK ${destino} -> "${docMatch.data().es}"`);
}

if (ops > 0) await batch.commit();

console.log(`\nListo: ${subidas} procesadas y enlazadas | ${omitidas} omitidas.`);
