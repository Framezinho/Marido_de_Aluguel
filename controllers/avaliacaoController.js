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

exports.buscarPorId = async (req, res) => {
    try {
        const avaliacao = await Avaliacao.findByPk(req.params.id);
        if (!avaliacao) return res.status(404).json({ error: "Avaliação não encontrada" });
        res.json(avaliacao);
    } catch (error) {
        console.error("Erro ao buscar avaliação:", error);
        res.status(500).json({ error: "Erro ao buscar avaliação", details: error.message });
    }
};

exports.atualizar = async (req, res) => {
    try {
        const avaliacao = await Avaliacao.findByPk(req.params.id);
        if (!avaliacao) return res.status(404).json({ error: "Avaliação não encontrada" });
        await avaliacao.update(req.body);
        res.json(avaliacao);
    } catch (error) {
        console.error("Erro ao atualizar avaliação:", error);
        res.status(500).json({ error: "Erro ao atualizar avaliação", details: error.message });
    }
};

exports.deletar = async (req, res) => {
    try {
        const avaliacao = await Avaliacao.findByPk(req.params.id);
        if (!avaliacao) return res.status(404).json({ error: "Avaliação não encontrada" });
        await avaliacao.destroy();
        res.status(204).end();
    } catch (error) {
        console.error("Erro ao deletar avaliação:", error);
        res.status(500).json({ error: "Erro ao deletar avaliação", details: error.message });
    }
};
