import { Pool } from "pg";

export const pool = new Pool({
  // host: "localhost",
  // user: "whyitboi",
  // database: "top_users",
  // password: process.env.DB_PASSWORD,
  // port: 5432,
  connectionString: process.env.DATABASE_URL,
});
