import app from "./app.js";
import db from "./config/database.config.js";

const SERVER_PORT = process.env.SERVER_PORT || 3000;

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

(async () => {
  await testDbConnections();

  const server = app.listen(SERVER_PORT, () => {
    console.log(`🚀 Paperify (Backend) Rodando na Porta: ${SERVER_PORT}`);
  });

  process.on("uncaughtException", (err) => {
    console.error("❌ Erro não tratado (sync):", err);
    shutdown(1);
  });

  process.on("unhandledRejection", (reason) => {
    console.error("⚠️ Rejeição de Promise não tratada:", reason);
    shutdown(1);
  });

  function shutdown(code = 0) {
    console.log("🛑 Encerrando servidor...");

    server.close(() => {
      console.log("✅ Servidor HTTP finalizado");
      process.exit(code);
    });

    setTimeout(() => {
      console.error("⏱️ Encerramento forçado");
      process.exit(code);
    }, 10000);
  }

  process.on("SIGTERM", shutdown);
  process.on("SIGINT", shutdown);
})();
