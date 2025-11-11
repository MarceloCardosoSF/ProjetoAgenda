const db = require("../database");

module.exports = {
  async findAll() {
    const [rows] = await db.query(
      "SELECT pessoas_id AS id, nome, cpf, criado_em FROM pessoas;"
    );
    return rows;
  },

  async create({ nome, cpf }) {
    const [result] = await db.query(
      "INSERT INTO pessoas (nome, cpf) VALUES (?, ?)",
      [nome, cpf]
    );
    return result.insertId;
  },

  async delete(id) {
    await db.query("DELETE FROM pessoas WHERE pessoas_id = ?", [id]);
  },
};
