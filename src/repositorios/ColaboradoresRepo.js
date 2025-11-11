const db = require("../database");

module.exports = {
  async findByEmail(email) {
    const [rows] = await db.query(
      "SELECT colaboradores_id AS id, nome, email, senha FROM colaboradores WHERE email = ? LIMIT 1",
      [email]
    );
    return rows[0] || null;
  }
};