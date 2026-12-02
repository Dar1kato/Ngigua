const admin = require("firebase-admin");
const sharp = require("sharp");
const path = require("path");

const serviceAccount = require("./serviceAccountKey.json");

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount),
  storageBucket: "diccionario-ngigua.firebasestorage.app",
});

const db = admin.firestore();
const bucket = admin.storage().bucket();

const COLECCION = "palabras"; // cambia si tu colección tiene otro nombre
const BORRAR_ORIGINAL = false;

async function getDownloadURL(file) {
  const [url] = await file.getSignedUrl({
    action: "read",
    expires: "03-01-2500",
  });

  return url;
}

async function convertirImagenes() {
  try {
    const snapshot = await db.collection(COLECCION).get();

    console.log(`Documentos encontrados: ${snapshot.size}`);

    let batch = db.batch();
    let opsEnBatch = 0;
    let convertidas = 0;

    for (const doc of snapshot.docs) {
      const data = doc.data();
      const url = data.imagen;

      if (!url) {
        continue;
      }

      if (!url.startsWith("http")) {
        continue;
      }

      if (url.includes(".webp")) {
        continue;
      }

      try {
        console.log(`Procesando: ${data.es || doc.id}`);

        const resp = await fetch(url);

        if (!resp.ok) {
          console.log(
            `No se pudo descargar (${data.es || doc.id}): ${resp.status}`
          );
          continue;
        }

        const bufferOriginal = Buffer.from(await resp.arrayBuffer());

        const bufferWebp = await sharp(bufferOriginal)
          .resize({
            width: 800,
            withoutEnlargement: true,
          })
          .webp({
            quality: 80,
          })
          .toBuffer();

        const rutaOriginal = decodeURIComponent(
          url.split("/o/")[1].split("?")[0]
        );

        const nombreBase = path.parse(rutaOriginal).name;

        const destinoWebp = `img/${nombreBase}.webp`;

        const archivoWebp = bucket.file(destinoWebp);

        await archivoWebp.save(bufferWebp, {
          metadata: {
            contentType: "image/webp",
            cacheControl: "public,max-age=31536000",
          },
        });

        const nuevaUrl = await getDownloadURL(archivoWebp);

        batch.update(doc.ref, {
          imagen: nuevaUrl,
        });

        opsEnBatch++;
        convertidas++;

        console.log(`Convertida: ${destinoWebp}`);

        if (opsEnBatch >= 400) {
          await batch.commit();
          batch = db.batch();
          opsEnBatch = 0;

          console.log("Batch guardado");
        }

        if (BORRAR_ORIGINAL && rutaOriginal !== destinoWebp) {
          await bucket.file(rutaOriginal).delete().catch(() => {});
        }
      } catch (error) {
        console.error(
          `Error procesando ${data.es || doc.id}:`,
          error.message
        );
      }
    }

    if (opsEnBatch > 0) {
      await batch.commit();
    }

    console.log(`Proceso terminado`);
    console.log(`Imágenes convertidas: ${convertidas}`);
  } catch (error) {
    console.error(error);
  }
}

convertirImagenes();