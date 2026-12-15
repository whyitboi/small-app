import { pool } from "./pool.js";

export async function getAllUsernames() {
  const { rows } = await pool.query("SELECT * FROM usernames");
  return rows;
}

export async function insertUsernames(username) {
  await pool.query("INSERT INTO usernames (username) VALUES ($1)", [username]);
}

export async function searchUsernames(query) {
  const { rows } = await pool.query(
    "SELECT * FROM usernames WHERE username ILIKE $1",
    [`%${query}%`],
  );
  return rows;
}

export async function deletAllUsernames() {
  await pool.query("DELETE * FROM usernames");
}
