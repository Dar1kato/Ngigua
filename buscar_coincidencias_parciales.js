import { initializeApp, cert } from 'firebase-admin/app';
import { getFirestore } from 'firebase-admin/firestore';
import fs from 'fs';
import path from 'path';

const serviceAccount = JSON.parse(fs.readFileSync('./serviceAccountKey.json', 'utf8'));
const CARPETA_LOCAL = './public/img';

initializeApp({ credential: cert(serviceAccount) });
const db = getFirestore();

const STOPWORDS = new Set(['de', 'del', 'la', 'las', 'el', 'los', 'en', 'y', 'o', 'un', 'una']);

const normalizarBase = (t) =>
  String(t || '')
    .toLowerCase()
    .trim()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();

const obtenerTokens = (t) =>
  normalizarBase(t)
    .split(/\s+/)
    .filter((w) => w.length >= 2 && !STOPWORDS.has(w));

const locales = fs.existsSync(CARPETA_LOCAL)
  ? fs
      .readdirSync(CARPETA_LOCAL)
      .filter((f) => /\.(jpe?g|png|webp)$/i.test(f))
      .map((f) => {
        const base = normalizarBase(path.parse(f).name);
        return {
          archivo: f,
          base,
          tokens: new Set(obtenerTokens(path.parse(f).name)),
        };
      })
  : [];

const snap = await db.collection('palabras').get();
const sinImagen = [];

snap.forEach((doc) => {
  const d = doc.data();
  if (!d.imagen || String(d.imagen).trim() === '') {
    sinImagen.push({
      id: d.id || doc.id,
      es: d.es || '(sin español)',
      ng: d.ng || '',
      categoria: d.categoria || 'sin categoria',
      tokens: obtenerTokens(d.es),
    });
  }
});

console.log(`Entradas sin imagen en Firestore: ${sinImagen.length}`);
console.log(`Archivos revisados en public/img: ${locales.length}\n`);

for (const p of sinImagen.sort((a, b) => a.categoria.localeCompare(b.categoria) || a.es.localeCompare(b.es))) {
  const matches = locales
    .map((loc) => {
      const compartidas = p.tokens.filter((tk) => loc.tokens.has(tk));
      const contieneSubcadena =
        compartidas.length === 0 &&
        p.tokens.some((tk) => tk.length >= 4 && loc.base.includes(tk));
      return {
        archivo: loc.archivo,
        compartidas,
        contieneSubcadena,
      };
    })
    .filter((m) => m.compartidas.length > 0 || m.contieneSubcadena);

  if (matches.length > 0) {
    const detalle = matches
      .map((m) =>
        m.compartidas.length > 0
          ? `${m.archivo} [palabras: ${m.compartidas.join(', ')}]`
          : `${m.archivo} [contiene raíz]`
      )
      .join(' | ');
    console.log(`[${p.categoria}] [${p.id}] ${p.es} -> ${detalle}`);
  }
}
