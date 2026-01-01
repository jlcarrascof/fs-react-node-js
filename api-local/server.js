const express = require('express');
const { Pool } = require('pg');
const cors = require('cors');

const app = express();
const port = process.env.PORT || 8080;

// Middleware
app.use(cors());
app.use(express.json());

// Conexión a PostgreSQL
const pool = new Pool({
  connectionString: process.env.CONNECTION_STRING || 'postgresql://postgres:postgres@localhost:5432/breakingbad',
});

// ✅ ENDPOINTS IDÉNTICOS A LA API ORIGINAL

// 1. GET /api/characters - Todos los personajes
app.get('/api/characters', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM characters ORDER BY char_id');
    res.json(result.rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// 2. GET /api/characters/:id - Personaje específico
app.get('/api/characters/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const result = await pool.query('SELECT * FROM characters WHERE char_id = $1', [id]);
    
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Character not found' });
    }
    
    res.json(result.rows[0]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// 3. GET /api/episodes - Todos los episodios
app.get('/api/episodes', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM episodes ORDER BY episode_id');
    res.json(result.rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// 4. GET /api/quotes - Todas las citas
app.get('/api/quotes', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM quotes ORDER BY quote_id');
    res.json(result.rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// 5. GET /api/deaths - Todas las muertes
app.get('/api/deaths', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM deaths ORDER BY death_id');
    res.json(result.rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// 6. Health check
app.get('/health', (req, res) => {
  res.json({ status: 'OK', message: 'Breaking Bad API is running' });
});

// 7. Documentación simple
app.get('/documentation', (req, res) => {
  const docs = {
    endpoints: [
      { method: 'GET', path: '/api/characters', description: 'Get all characters' },
      { method: 'GET', path: '/api/characters/:id', description: 'Get character by ID' },
      { method: 'GET', path: '/api/episodes', description: 'Get all episodes' },
      { method: 'GET', path: '/api/quotes', description: 'Get all quotes' },
      { method: 'GET', path: '/api/deaths', description: 'Get all deaths' },
    ],
    note: 'This is a local replica of the original Breaking Bad API'
  };
  res.json(docs);
});

// Iniciar servidor
app.listen(port, () => {
  console.log(`✅ Breaking Bad API running on http://localhost:${port}`);
  console.log(`📚 Documentation: http://localhost:${port}/documentation`);
});