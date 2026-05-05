const express = require('express');
const router = express.Router();
const Anthropic = require('@anthropic-ai/sdk');
const { pool } = require('../db');

// POST /api/recommendations
router.post('/', async (req, res) => {
  const { userPrompt, preferences, apiKey } = req.body;

  if (!userPrompt) {
    return res.status(400).json({ error: 'userPrompt is required' });
  }

  const key = apiKey || process.env.ANTHROPIC_API_KEY;
  if (!key || key === 'your_anthropic_api_key_here') {
    return res.status(400).json({ error: 'Anthropic API key is required. Please provide it in the settings.' });
  }

  try {
    const client = new Anthropic({ apiKey: key });

    const systemPrompt = `You are an expert video game recommender. When given a user's preferences and prompt, 
    you respond ONLY with a valid JSON array (no markdown, no extra text) of exactly 5 game recommendations.
    Each game object must have these fields:
    - title: string (game name)
    - genre: string (e.g. RPG, FPS, Strategy)
    - platform: string (e.g. PC, PS5, Xbox, Nintendo Switch, Multi-platform)
    - description: string (2-3 sentence description of the game)
    - whyRecommended: string (1-2 sentences on why this matches the user's request)
    - rating: string (e.g. "9/10", "8.5/10")
    
    Respond ONLY with the JSON array. No explanation, no markdown fences.`;

    const userMessage = `User request: "${userPrompt}"
    ${preferences?.genres?.length ? `Preferred genres: ${preferences.genres.join(', ')}` : ''}
    ${preferences?.platforms?.length ? `Preferred platforms: ${preferences.platforms.join(', ')}` : ''}
    ${preferences?.mood ? `Current mood: ${preferences.mood}` : ''}
    ${preferences?.playTime ? `Available play time: ${preferences.playTime}` : ''}
    
    Give me 5 game recommendations.`;

    const message = await client.messages.create({
      model: 'claude-sonnet-4-20250514',
      max_tokens: 2000,
      messages: [{ role: 'user', content: userMessage }],
      system: systemPrompt,
    });

    const rawText = message.content[0].text.trim();
    let games;
    try {
      games = JSON.parse(rawText);
    } catch (e) {
      const cleaned = rawText.replace(/```json|```/g, '').trim();
      games = JSON.parse(cleaned);
    }

    // Save to PostgreSQL
    const result = await pool.query(
      `INSERT INTO recommendations (user_prompt, preferences, games)
       VALUES ($1, $2, $3)
       RETURNING id`,
      [userPrompt, JSON.stringify(preferences || {}), JSON.stringify(games)]
    );

    res.json({ success: true, games, id: result.rows[0].id });
  } catch (err) {
    console.error('Error:', err.message);
    res.status(500).json({ error: err.message || 'Failed to get recommendations' });
  }
});

module.exports = router;
