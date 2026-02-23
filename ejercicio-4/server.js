const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

app.get('/', (req, res) => {
  res.json({ mensaje: 'Backend API en', puerto: PORT });
});

app.get('/saludo/:nombre', (req, res) => {
  res.json({ saludo: `Hola ${req.params.nombre}` });
});

app.listen(PORT, () => {
  console.log(`Backend escuchando en puerto ${PORT}`);
});