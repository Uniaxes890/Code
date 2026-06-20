// src/db.ts
import dotenv from 'dotenv';
import sql from 'mssql';

dotenv.config();

const dbConfig: sql.config = {
  user: process.env.DB_USER ?? '',
  password: process.env.DB_PASSWORD ?? '',
  server: process.env.DB_SERVER ?? '',
  port: parseInt(process.env.DB_PORT || "1433", 10),
  database: process.env.DB_NAME ?? '',
  options: {
    encrypt: process.env.DB_ENCRYPT === 'true',
    trustServerCertificate: process.env.DB_TRUST_SERVER_CERTIFICATE === 'true',
  },
};

let pool: sql.ConnectionPool | null = null;

export async function getPool(): Promise<sql.ConnectionPool> {
  if (pool && pool.connected) {
    return pool;
  }

  pool = new sql.ConnectionPool(dbConfig);
  await pool.connect();

  return pool;
}