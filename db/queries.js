import { pool } from "./pool.js";

export async function getAllUsernames() {
  const { rows } = await pool.query("SELECT * FROM usernames");
  return rows;
}

export async function insertUsernames(username) {
  await pool.query("INSERT INTO usernames (username) VALUES ($1)", [username]);
}

export async function searchUsernames(query) {
  const allUsers = await getAllUsernames();
  allUsers.find((user) => {
    return user.username.includes(query);
  });
}
