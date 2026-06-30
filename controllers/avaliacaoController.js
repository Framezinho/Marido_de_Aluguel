const Avaliacao = require("../models/Avaliacao");

exports.avaliar = async (req, res) => {
    try {
        const avaliacao = await Avaliacao.create(req.body);
        res.status(201).json(avaliacao);
    } catch (error) {
        console.error("Erro ao criar avaliação:", error);
        res.status(500).json({ error: "Erro ao criar avaliação", details: error.message });
    }
};

exports.listar = async (req, res) => {
    try {
        const avaliacoes = await Avaliacao.findAll();
        res.json(avaliacoes);
    } catch (error) {
        console.error("Erro ao listar avaliações:", error);
        res.status(500).json({ error: "Erro ao listar avaliações", details: error.message });
    }
};
