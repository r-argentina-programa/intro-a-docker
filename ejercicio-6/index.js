const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

app.get('/', (req, res) => {
  res.json({
    mensaje: 'Ejercicio 6 - Multi-Stage Build',
    user: process.getuid ? process.getuid() : 'N/A',
    group: process.getgid ? process.getgid() : 'N/A'
  });
});

app.get('/health', (req, res) => {
  res.json({ status: 'healthy' });
});

app.listen(PORT, () => {
  console.log(`App corriendo en puerto ${PORT}`);
  if (process.getuid) {
    console.log(`Ejecutándose como UID: ${process.getuid()}, GID: ${process.getgid()}`);
  }
});