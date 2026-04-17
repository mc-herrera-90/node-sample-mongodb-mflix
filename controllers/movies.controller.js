const { connectDB } = require('../config/db');
const { ObjectId } = require('mongodb');

// 🎬 TODAS
async function getMovies(req, res) {
    try {
        const db = await connectDB();

        const movies = await db.collection('movies')
            .find({
                poster: { $exists: true, $ne: '' },
            })
            .limit(100)
            .toArray();

        res.json(movies);

    } catch(error) {
        console.error(error);
        res.status(500).json({error: 'Error al obtener las películas'});
    }
}

// 🔍 BÚSQUEDA
async function searchMovies(req, res) {
    try {
        const db = await connectDB();
        const title = req.query.title || '';

        if (!title.trim()) {
            return res.json([]);
        }

        const movies = await db.collection('movies')
            .find({
                title: { $regex: title, $options: 'i' },
                poster: { $exists: true, $ne: '' },
            })
            .limit(10)
            .toArray();

        res.json(movies);

    } catch(error) {
        console.error(error);
        res.status(500).json({error: 'Error en la búsqueda'});
    }
}

// 🎯 DETALLE
async function getMovieById(req, res) {
    try {
        const { id } = req.params;
        const db = await connectDB();

        const movie = await db.collection('movies').findOne({
            _id: new ObjectId(id)
        });

        if (!movie) {
            return res.status(404).json({ error: 'Película no encontrada' });
        }

        res.json(movie);

    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Error al obtener la película' });
    }
}

module.exports = { getMovies, searchMovies, getMovieById };