const db = require("../database");

module.exports = {
  // aceita filtros opcionais
  async findAll({ pessoa_id, data } = {}) {
    if (pessoa_id) {
      const [rows] = await db.query(
        `SELECT a.*, p.nome AS pessoa_nome
           FROM agenda a
           JOIN pessoas p ON p.pessoas_id = a.pessoa_id
          WHERE a.pessoa_id = ?
          ORDER BY a.id DESC`,
        [pessoa_id]
      );
      return rows;
    }

    if (data) {
      const [rows] = await db.query(
        `SELECT a.*, p.nome AS pessoa_nome
           FROM agenda a
           JOIN pessoas p ON p.pessoas_id = a.pessoa_id
          WHERE a.dataMarcada = ?
          ORDER BY a.id DESC`,
        [data]
      );
      return rows;
    }

    const [rows] = await db.query(
      `SELECT a.*, p.nome AS pessoa_nome
         FROM agenda a
         JOIN pessoas p ON p.pessoas_id = a.pessoa_id
        ORDER BY a.id DESC`
    );
    return rows;
  },

  async findConflict(pessoa_id, dataMarcada) {
    const [rows] = await db.query(
      "SELECT id FROM agenda WHERE pessoa_id = ? AND dataMarcada = ? LIMIT 1",
      [pessoa_id, dataMarcada]
    );
    return rows[0] || null;
  },

  async create({ pessoa_id, titulo, dataMarcada }) {
    const [result] = await db.query(
      "INSERT INTO agenda (pessoa_id, titulo, dataMarcada) VALUES (?, ?, ?)",
      [pessoa_id, titulo, dataMarcada]
    );
    return result.insertId;
  },

  async delete(id) {
    await db.query("DELETE FROM agenda WHERE id = ?", [id]);
  },
};
