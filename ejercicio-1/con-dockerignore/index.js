const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

app.get('/', (req, res) => {
  res.json({
    mensaje: '¡Hola desde Docker!',
    ejercicio: '1 - .dockerignore',
    timestamp: new Date().toISOString()
  });
});

app.get('/saludo/:nombre', (req, res) => {
  res.json({
    mensaje: `¡Hola ${req.params.nombre}!`,
    curso: 'Argentina Programa'
  });
});

app.listen(PORT, () => {
  console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`);
});
