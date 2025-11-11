const express = require("express");
const AgendaController = require("../controller/AgendaController");
const router = express.Router();

router.get("/", AgendaController.index);
router.post("/", AgendaController.store);
router.delete("/:id", AgendaController.delete);

module.exports = router;