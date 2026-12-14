import { Client } from "pg";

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
    connectionString:
      "postgresql://whyitboi:pas@2023E@localhost:5432/top_users",
  });
  await client.connect();
  await client.query(SQL);
  await client.end();

  console.log("done");
}

main();
