require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { initDB } = require('./db');

const recommendationRoutes = require('./routes/recommendations');
const historyRoutes = require('./routes/history');

const app = express();

app.use(cors({ origin: 'http://localhost:3000' }));
app.use(express.json());

// Routes
app.use('/api/recommendations', recommendationRoutes);
app.use('/api/history', historyRoutes);

// Health check
app.get('/api/health', (req, res) => res.json({ status: 'ok' }));

// Connect to PostgreSQL and start server
const PORT = process.env.PORT || 5000;

initDB()
  .then(() => {
    app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
  })
  .catch(err => {
    console.error('❌ Failed to initialise database:', err.message);
    process.exit(1);
  });
