const express = require("express");
const PessoasController = require("../controller/PessoasController");
const router = express.Router();

router.get("/", PessoasController.index);
router.post("/", PessoasController.store)
router.delete("/:id", PessoasController.delete);

module.exports = router;