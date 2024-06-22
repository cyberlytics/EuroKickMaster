import './envConfig';
import { defineConfig } from 'drizzle-kit';
import { config as loadEnv } from 'dotenv';
loadEnv();

const POSTGRES_URL = process.env.POSTGRES_URL;

if (!POSTGRES_URL) {
  throw new Error("POSTGRES_URL environment variable is not set");
}

export default defineConfig({
  schema: './app/server/db/schema.ts',
  dialect: "postgresql", 
  dbCredentials: {
    url: POSTGRES_URL,
  },
  
});
