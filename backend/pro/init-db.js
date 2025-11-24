const { Pool } = require('pg');
const fs = require('fs');
const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '.env') });

const pool = new Pool({
  user: process.env.PG_USER || 'postgres',
  host: process.env.PG_HOST || 'localhost',
  database: process.env.PG_DATABASE || 'urls',
  password: String(process.env.PG_PASSWORD || ''),
  port: parseInt(process.env.PG_PORT || '5432', 10),
});

console.log('Database config:', {
  user: process.env.PG_USER,
  host: process.env.PG_HOST,
  database: process.env.PG_DATABASE,
  port: process.env.PG_PORT,
  passwordSet: !!process.env.PG_PASSWORD
});

async function initDatabase() {
  try {
    console.log('Connecting to database...');
    const client = await pool.connect();
    
    console.log('Reading init.sql...');
    const sql = fs.readFileSync(path.join(__dirname, 'init.sql'), 'utf8');
    
    console.log('Creating tables...');
    await client.query(sql);
    
    console.log('✅ Database initialized successfully!');
    console.log('Tables created:');
    console.log('  - links');
    
    client.release();
    await pool.end();
  } catch (error) {
    console.error('❌ Error initializing database:', error.message);
    process.exit(1);
  }
}

initDatabase();
