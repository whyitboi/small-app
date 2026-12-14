import { pool } from "./pool.js";

export async function getAllUsernames() {
  const { rows } = await pool.query("SELECT * FROM usernames");
  return rows;
}

export async function insertUsernames() {
  await pool.query("INSERT INTO usernames (username) VALUES ($1)", [username]);
}

//export { getAllUsernames, insertUsernames };
