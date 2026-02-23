const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

const SECRET_KEY = process.env.SECRET_KEY || 'no-configurado';
const APP_VERSION = process.env.APP_VERSION || '1.0.0';

app.get('/', (req, res) => {
  res.json({
    mensaje: 'Ejercicio 5 - ARGs vs ENVs',
    version: APP_VERSION,
    secretConfigurado: SECRET_KEY !== 'no-configurado'
  });
});

app.get('/secreto', (req, res) => {
  res.json({
    secret: SECRET_KEY,
    advertencia: '⚠️ Nunca expongas secretos en producción así!'
  });
});

app.listen(PORT, () => {
  console.log(`App corriendo en puerto ${PORT}`);
  console.log(`SECRET_KEY: ${SECRET_KEY}`);
});