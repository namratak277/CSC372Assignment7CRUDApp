"use strict";
const { Pool } = require('pg');

const pool = new Pool({
  connectionString: process.env.DATABASE_URL || 'postgresql://postgres:postgres@localhost:5432/jokebook'
});

// Ensure tables exist
pool.query(`
CREATE TABLE IF NOT EXISTS jokes (
    id SERIAL PRIMARY KEY,
    category VARCHAR(50) NOT NULL,
    setup TEXT NOT NULL,
    delivery TEXT NOT NULL
);
`);

const getCategories = async () => {
  const result = await pool.query('SELECT DISTINCT category FROM jokes');
  return result.rows.map(row => row.category);
};

const getJokesByCategory = async (category, limit) => {
  let query = 'SELECT * FROM jokes WHERE category=$1';
  if (limit) query += ` LIMIT ${limit}`;
  const result = await pool.query(query, [category]);
  return result.rows;
};

const getRandomJoke = async () => {
  const result = await pool.query('SELECT * FROM jokes ORDER BY RANDOM() LIMIT 1');
  return result.rows[0];
};

const addJoke = async (category, setup, delivery) => {
  const result = await pool.query(
    'INSERT INTO jokes (category, setup, delivery) VALUES ($1, $2, $3) RETURNING *',
    [category, setup, delivery]
  );
  return result.rows[0];
};

const getAllJokes = async () => {
  const result = await pool.query('SELECT * FROM jokes ORDER BY category, id');
  return result.rows;
};

module.exports = {
  getCategories,
  getJokesByCategory,
  getRandomJoke,
  addJoke,
  getAllJokes
};
