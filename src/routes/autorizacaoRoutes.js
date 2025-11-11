const express = require("express");
const AutorizacaoController = require("../controller/AutorizacaoController");
const autenticacao = require("../middleware/autenticacao");

const router = express.Router();

router.post("/login", AutorizacaoController.login);
router.get("/me", autenticacao, AutorizacaoController.me); // só uma rota de teste

module.exports = router;