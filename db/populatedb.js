import { Client } from "pg";

const PWD = process.env.DB_PASSWORD;

const SQL = `
CREATE TABLE IF NOT EXISTS usernames (
    id INTEGER PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
    username VARCHAR (255));

INSERT INTO usernames (username)
VALUES
    ('Bryan'),
    ('Odin'),
    ('Demon');
`;

async function main() {
  console.log("seeding...");
  const client = new Client({
    connectionString: process.argv[2] ?? process.env.DATABASE_URL,
    //connectionString:`postgresql://whyitboi:${encodeURIComponent(PWD)}@localhost:5432/top_users`
  });
  await client.connect();
  await client.query(SQL);
  await client.end();

  console.log("done");
}

main();
