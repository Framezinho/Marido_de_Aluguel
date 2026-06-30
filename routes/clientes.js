const express = require("express");
const router = express.Router();

router.get("/", (req, res) => {
    res.status(501).json({ message: "Rota de clientes ainda não implementada" });
});

module.exports = router;
