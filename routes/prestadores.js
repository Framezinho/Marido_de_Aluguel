const express = require("express");
const router = express.Router();
const controller = require("../controllers/prestadorController");

router.get("/", controller.listar);
router.post("/", controller.cadastrar);
router.get("/cidade/:cidade", controller.buscarCidade);
router.get("/:id", controller.buscarPorId);
router.put("/:id", controller.atualizar);
router.delete("/:id", controller.deletar);

module.exports = router;
