import { Pool } from 'pg';

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: process.env.NODE_ENV === 'production' ? { rejectUnauthorized: false } : false,
});

export { pool };

// Database schema for users table
export const createUsersTable = async () => {
  const client = await pool.connect();
  try {
    await client.query(`
      CREATE TABLE IF NOT EXISTS users (
        id SERIAL PRIMARY KEY,
        fid VARCHAR(255) UNIQUE NOT NULL,
        wallet_address VARCHAR(255),
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `);
    console.log('Users table created successfully');
  } catch (error) {
    console.error('Error creating users table:', error);
  } finally {
    client.release();
  }
};

export const insertUser = async (fid: string, walletAddress?: string) => {
  const client = await pool.connect();
  try {
    const result = await client.query(
      `INSERT INTO users (fid, wallet_address) 
       VALUES ($1, $2) 
       ON CONFLICT (fid) 
       DO UPDATE SET 
         wallet_address = EXCLUDED.wallet_address,
         updated_at = CURRENT_TIMESTAMP
       RETURNING *`,
      [fid, walletAddress]
    );
    return result.rows[0];
  } catch (error) {
    console.error('Error inserting user:', error);
    throw error;
  } finally {
    client.release();
  }
};
