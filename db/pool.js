import { Pool } from "pg";

export const pool = new Pool({
  host: "localhost",
  user: "whyitboi",
  database: "top_users",
  password: "pas@2023E",
  port: 5432,
});
