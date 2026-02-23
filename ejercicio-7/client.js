const http = require('http');

const API_URL = process.env.API_URL || 'http://localhost:3000';

function hacerPeticion() {
  console.log(`Intentando conectar a: ${API_URL}`);
  
  const url = new URL(API_URL);
  
  const options = {
    hostname: url.hostname,
    port: url.port || 3000,
    path: '/',
    method: 'GET'
  };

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
  });

  req.end();
}

hacerPeticion();