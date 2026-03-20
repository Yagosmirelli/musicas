const express = require('express');
const app = express();
const musicaRoutes = require('../musicas/routes/musicaRoutes');

app.use(express.json());

app.use('/musicas', musicaRoutes);

app.listen(3000, () => {
    console.log('Servidor rodando em http://localhost:3000/musicas');
});