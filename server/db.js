const { Pool } = require('pg');

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: process.env.DATABASE_URL && process.env.DATABASE_URL.includes('sslmode=disable')
    ? false
    : { rejectUnauthorized: false }, // required for most hosted PostgreSQL (Supabase, Neon, Railway, etc.)
});

// Create tables if they don't exist
async function initDB() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS recommendations (
      id          SERIAL PRIMARY KEY,
      user_prompt TEXT        NOT NULL,
      preferences JSONB,
      games       JSONB,
      created_at  TIMESTAMPTZ DEFAULT NOW()
    );
  `);
  console.log('✅ PostgreSQL tables ready');
}

module.exports = { pool, initDB };
