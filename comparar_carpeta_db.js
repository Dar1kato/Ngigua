import { initializeApp, cert } from 'firebase-admin/app';
import { getFirestore } from 'firebase-admin/firestore';
import fs from 'fs';
import path from 'path';

const serviceAccount = JSON.parse(fs.readFileSync('./serviceAccountKey.json', 'utf8'));
const CARPETA_LOCAL = './public/img';

initializeApp({ credential: cert(serviceAccount) });
const db = getFirestore();

const normalizar = (t) =>
  String(t || '')
    .toLowerCase()
    .trim()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '_')
    .replace(/^_+|_+$/g, '');

const locales = fs.existsSync(CARPETA_LOCAL)
  ? fs
      .readdirSync(CARPETA_LOCAL)
      .filter((f) => /\.(jpe?g|png|webp)$/i.test(f))
      .map((f) => ({ archivo: f, base: normalizar(path.parse(f).name) }))
  : [];

const snap = await db.collection('palabras').get();
const faltantesMap = new Map();
const yaConImagenSet = new Set();

snap.forEach((doc) => {
  const d = doc.data();
  const baseEs = normalizar(d.es);
  if (!baseEs) return;

  if (d.imagen && String(d.imagen).trim() !== '') {
    yaConImagenSet.add(baseEs);
  } else if (!faltantesMap.has(baseEs)) {
    faltantesMap.set(baseEs, {
      id: d.id || doc.id,
      es: d.es,
      ng: d.ng || '',
      categoria: d.categoria || 'sin categoria',
    });
  }
});

const coincidenConFaltantes = [];
const sinMatchDirecto = [];
const basesCoincidentes = new Set();

for (const loc of locales) {
  if (faltantesMap.has(loc.base)) {
    coincidenConFaltantes.push({ ...loc, palabra: faltantesMap.get(loc.base) });
    basesCoincidentes.add(loc.base);
  } else {
    sinMatchDirecto.push({
      ...loc,
      estado: yaConImagenSet.has(loc.base) ? 'ya tiene imagen en DB' : 'sin match exacto',
    });
  }
}

const aunSinImagenNiArchivo = [...faltantesMap.entries()]
  .filter(([base]) => !basesCoincidentes.has(base))
  .map(([, p]) => p);

console.log(`Archivos locales en public/img:           ${locales.length}`);
console.log(`Coinciden con palabras faltantes en DB:   ${coincidenConFaltantes.length}`);
console.log(`Archivos locales sin match en faltantes:  ${sinMatchDirecto.length}`);
console.log(`Palabras faltantes sin archivo local:     ${aunSinImagenNiArchivo.length}\n`);

if (coincidenConFaltantes.length > 0) {
  console.log('=== LISTOS PARA SUBIR (COINCIDEN CON FALTANTES) ===');
  coincidenConFaltantes.forEach((c) =>
    console.log(`  ${c.archivo} -> [${c.palabra.id}] ${c.palabra.es}`)
  );
  console.log('');
}

if (sinMatchDirecto.length > 0) {
  console.log('=== ARCHIVOS LOCALES SIN MATCH EN FALTANTES ===');
  sinMatchDirecto.forEach((s) => console.log(`  ${s.archivo} (${s.estado})`));
  console.log('');
}

console.log('=== PALABRAS SIN IMAGEN NI ARCHIVO LOCAL ===');
aunSinImagenNiArchivo
  .sort((a, b) => a.categoria.localeCompare(b.categoria) || a.es.localeCompare(b.es))
  .forEach((p) => console.log(`  [${p.categoria}] [${p.id}] ${p.es} (${p.ng})`));
