const http = require('http');

const API_URL = process.env.API_URL || 'http://api-service:3000';

const url = new URL(API_URL);

const options = {
  hostname: url.hostname,
  port: url.port || 3000,
  path: '/',
  method: 'GET'
};

console.log(`Intentando conectar a: ${API_URL}`);

const req = http.request(options, (res) => {
  let data = '';
  res.on('data', (chunk) => { data += chunk; });
  res.on('end', () => {
    console.log('Respuesta del backend:');
    console.log(data);
  });
});

req.on('error', (e) => {
  console.error(`Error de conexión: ${e.message}`);
  console.error(`No se pudo conectar a ${API_URL}`);
});

req.end();