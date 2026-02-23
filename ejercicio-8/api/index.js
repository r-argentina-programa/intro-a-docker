const express = require('express');
const { Pool } = require('pg');
const app = express();
const PORT = process.env.PORT || 3000;

const pool = new Pool({
  connectionString: process.env.DATABASE_URL
});

app.get('/', async (req, res) => {
  try {
    const result = await pool.query('SELECT NOW()');
    res.json({
      mensaje: 'Ejercicio 8 - Docker Compose',
      database: 'Conectado',
      time: result.rows[0].now,
      redis_url: process.env.REDIS_URL || 'no configurado'
    });
  } catch (error) {
    res.status(500).json({
      mensaje: 'Ejercicio 8 - Docker Compose',
      database: 'Error de conexión',
      error: error.message
    });
  }
});

app.get('/health', (req, res) => {
  res.json({ status: 'healthy', timestamp: new Date().toISOString() });
});

app.listen(PORT, () => {
  console.log(`API corriendo en puerto ${PORT}`);
});