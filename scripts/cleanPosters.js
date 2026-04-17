require('dotenv').config();

const { connectDB } = require('../config/db');
const axios = require('axios');

async function isValid(url) {
  try {
    const res = await axios.head(url, { timeout: 3000 });
    return res.status === 200;
  } catch {
    return false;
  }
}

async function cleanFastParallel() {
  const db = await connectDB();

  const movies = await db.collection('movies')
    .find({})
    .limit(5000) // 🔥 empieza con menos
    .toArray();

  console.log(`🎬 Procesando: ${movies.length}`);

  const batchSize = 20; // 🔥 paralelo

  for (let i = 0; i < movies.length; i += batchSize) {
    const batch = movies.slice(i, i + batchSize);

    await Promise.all(
      batch.map(async (movie) => {
        const valid = await isValid(movie.poster);

        if (!valid) {
          await db.collection('movies').deleteOne({ _id: movie._id });
          console.log(`❌ Eliminada: ${movie.title}`);
        } else {
          console.log(`✅ OK: ${movie.title}`);
        }
      })
    );

    console.log(`⚡ Batch ${i + batch.length}/${movies.length}`);
  }

  console.log('🔥 Limpieza terminada');
}

cleanFastParallel();