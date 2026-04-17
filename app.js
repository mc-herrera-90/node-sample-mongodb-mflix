const express = require('express');
require('dotenv').config();
const cors = require('cors');

const moviesRoutes = require('./routes/movies.routes');

const app = express();

app.use(cors());
app.use(express.json());

app.use('/movies', moviesRoutes);

app.listen(process.env.PORT, () => {
    console.log(`Server running in http://localhost:${process.env.PORT}`)
})