const express = require("express");
const router = express.Router();
const controller = require("../controllers/prestadorController");

router.get("/", controller.listar);
router.post("/", controller.cadastrar);
router.get("/cidade/:cidade", controller.buscarCidade);

module.exports = router;
