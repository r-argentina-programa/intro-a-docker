const fs = require('fs');
const path = require('path');

const DATA_DIR = process.env.DATA_DIR || './data';
const FILE_PATH = path.join(DATA_DIR, 'log.txt');

function crearDirectorio() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
}

function escribirLog(mensaje) {
  crearDirectorio();
  const timestamp = new Date().toISOString();
  const linea = `[${timestamp}] ${mensaje}\n`;
  fs.appendFileSync(FILE_PATH, linea);
  console.log(`✅ Escrito: ${linea.trim()}`);
  leerLog();
}

function leerLog() {
  if (fs.existsSync(FILE_PATH)) {
    const contenido = fs.readFileSync(FILE_PATH, 'utf8');
    console.log('📖 Contenido del log:');
    console.log(contenido);
    return contenido;
  } else {
    console.log('❌ No existe el archivo de log');
    return null;
  }
}

const args = process.argv.slice(2);
const comando = args[0];

if (comando === 'escribir') {
  const mensaje = args[1] || 'Mensaje de prueba';
  escribirLog(mensaje);
} else if (comando === 'leer') {
  leerLog();
} else {
  console.log('Uso: node index.js [escribir|leer] [mensaje]');
  console.log('Ejemplo: node index.js escribir "Hola mundo"');
}
