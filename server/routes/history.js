const express = require('express');
const router = express.Router();
const { pool } = require('../db');

// GET /api/history
router.get('/', async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT id, user_prompt, games, created_at
       FROM recommendations
       ORDER BY created_at DESC
       LIMIT 20`
    );

    // Normalise shape to match what the React frontend expects
    const history = result.rows.map(row => ({
      _id: row.id,
      userPrompt: row.user_prompt,
      games: row.games,
      createdAt: row.created_at,
    }));

    res.json(history);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// DELETE /api/history/:id
router.delete('/:id', async (req, res) => {
  try {
    await pool.query('DELETE FROM recommendations WHERE id = $1', [req.params.id]);
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
