const express = require("express");
const router = express.Router();
const controller = require("../controllers/agendamentoController");

router.get("/", controller.listar);
router.post("/", controller.agendar);

module.exports = router;
