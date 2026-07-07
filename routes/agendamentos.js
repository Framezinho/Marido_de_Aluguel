const express = require("express");
const router = express.Router();
const controller = require("../controllers/agendamentoController");

router.get("/", controller.listar);
router.post("/", controller.agendar);
router.get("/:id", controller.buscarPorId);
router.put("/:id", controller.atualizar);
router.delete("/:id", controller.deletar);

module.exports = router;
