const express = require('express');
const _ = require('lodash');
const moment = require('moment');
const app = express();
const PORT = process.env.PORT || 3000;

app.get('/', (req, res) => {
  res.json({
    mensaje: 'Ejercicio 2 - Layer Cache',
    hora: moment().format('LLLL'),
    version: process.env.APP_VERSION || '1.0.0'
  });
});

app.get('/info', (req, res) => {
  const numeros = [1, 2, 3, 4, 5];
  res.json({
    aleatorio: _.shuffle(numeros),
    curso: 'Argentina Programa',
    modulo: 'Docker - Capas y Cache'
  });
});

app.listen(PORT, () => {
  console.log(`🚀 Servidor en puerto ${PORT}`);
});
