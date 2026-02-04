import { Client } from 'pg';
import * as dotenv from 'dotenv';

dotenv.config();

const run = async () => {
  const host = process.env.DB_HOST || 'localhost';
  const port = parseInt(process.env.DB_PORT ?? '5432', 10);
  const user = process.env.DB_USER || 'postgres';
  const password = process.env.DB_PASSWORD || 'postgres123';
  const database = process.env.DB_NAME || 'loan_db';

  const adminClient = new Client({
    host,
    port,
    user,
    password,
    database: 'postgres',
  });

  try {
    await adminClient.connect();
    console.log(`Connected to PostgreSQL at ${host}:${port}`);

    const checkResult = await adminClient.query(`SELECT 1 FROM pg_database WHERE datname = $1`, [database]);

    if (checkResult.rows.length > 0) {
      console.log(`Database '${database}' already exists`);
      await adminClient.end();
      return;
    }

    await adminClient.query(`CREATE DATABASE "${database}"`);
    console.log(`Database '${database}' created successfully`);
  } catch (error) {
    console.error('Error initializing database:', error);
    process.exit(1);
  } finally {
    await adminClient.end();
  }
};

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
