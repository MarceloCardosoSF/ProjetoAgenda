require("dotenv").config();
const fs = require("fs");
const path = require("path");
const mysql = require("mysql2/promise");

async function initDb() {
  console.log("Conexão com MySQL");

  const conn = await mysql.createConnection({
    host: process.env.DB_HOST || "127.0.0.1",
    user: process.env.DB_USER || "root",
    password: process.env.DB_PASSWORD || "",
    port: Number(process.env.DB_PORT || 3306),
    multipleStatements: true,
  });
// ordem explícita das migrations a serem rodadas
  const migrationsDir = path.join(__dirname, "..", "migrations");
  const files = [
    "01_banco.sql",
    "02_Colaboradores.sql",
    "03_Pessoas.sql",
    "04_Agenda.sql",
    "05_Inserts.sql"
  ];

  console.log("Executando migrations\n");
// laço de repetição pra identificar certeiramente caso uma migration falhe
  for (const file of files) {
    const filePath = path.join(migrationsDir, file);
    console.log(`Executando: ${file}`);
    const sql = fs.readFileSync(filePath, "utf8");
    await conn.query(sql);
  }
  console.log("Banco inicializado");
  await conn.end();
}

module.exports = initDb;
