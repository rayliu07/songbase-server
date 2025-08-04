import express from 'express';
import pool from '../db/pool.js';

const router = express.Router();

// GET all songs
router.get('/', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM songs ORDER BY id LIMIT 100');
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
