import { Database } from "arangojs";

const dbNames = Object.keys(process.env)
  .filter((key) => key.startsWith("DB_") && key.endsWith("_HOST"))
  .map((key) => key.replace("DB_", "").replace("_HOST", "").toLowerCase());

const db = {};

dbNames.forEach((name) => {
  const prefix = `DB_${name.toUpperCase()}`;

  db[name] = new Database({
    url: process.env[`${prefix}_HOST`],
    databaseName: process.env[`${prefix}_NAME`],
    auth: {
      username: process.env[`${prefix}_USER`],
      password: process.env[`${prefix}_PASS`],
    },
    agentOptions: {
      keepAlive: true,
      maxSockets: 50,
    },
  });
});

async function testDbConnections() {
  for (const [name, connection] of Object.entries(db)) {
    try {
      await connection.query("RETURN 1");
      console.log(`✅ Conexão com o banco '${name}' OK`);
    } catch (err) {
      console.error(`❌ Falha ao conectar no banco '${name}':`, err.message);
    }
  }
}

testDbConnections();

export default db;
