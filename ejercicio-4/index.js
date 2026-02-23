const fs = require('fs');
const path = require('path');

const DATA_DIR = './data';

function writeLog() {
    fs.writeFileSync('./data/log.txt', `Log entry at ${new Date().toISOString()}`);
}

writeLog();
const args = process.argv.slice(2);
const comando = args[0];

if (comando === 'escribir') {
    const mensaje = args[1] || 'Mensaje de prueba';
    writeLog(mensaje);
} else {
    console.log('Uso: node src/ejercicios/persistent-data/index.js [escribir|leer] [mensaje]');
    writeLog(mensaje);
    }
}

const contenido = fs.readFileSync('./data/log.txt', 'utf8');
console.log('Contenido actual del log:');
    console.log(contenido);