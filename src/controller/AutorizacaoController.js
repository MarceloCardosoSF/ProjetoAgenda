const jwt = require("jsonwebtoken");
const ColaboradoresRepo = require("../repositorios/ColaboradoresRepo");

module.exports = {
  async login(req, res) {
    const { email, senha } = req.body;
    if (!email || !senha) {
      return res.status(400).json({ erro: "Informe email e senha." });
    }

    const user = await ColaboradoresRepo.findByEmail(email);
    if (!user || user.senha !== senha) {
      return res.status(401).json({ erro: "Email ou senha inválidos." });
    }

    const payload = { sub: user.id, nome: user.nome, email: user.email };
    const token = jwt.sign(payload, process.env.JWT_SECRET, {
      expiresIn: process.env.JWT_EXPIRES || "1h"
    });

    return res.json({ token, usuario: { id: user.id, nome: user.nome, email: user.email } });
  },

  async me(req, res) {
    return res.json({ autenticado: true, user: req.user });
  }
};
