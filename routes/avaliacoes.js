const express = require("express");
const router = express.Router();
const controller = require("../controllers/avaliacaoController");

router.get("/", controller.listar);
router.post("/", controller.avaliar);

module.exports = router;
