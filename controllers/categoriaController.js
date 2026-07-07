const Categoria = require("../models/Categoria");

exports.listar = async (req, res) => {
    try {
        const categorias = await Categoria.findAll();
        res.json(categorias);
    } catch (error) {
        console.error("Erro ao listar categorias:", error);
        res.status(500).json({ error: "Erro ao listar categorias", details: error.message });
    }
};

exports.cadastrar = async (req, res) => {
    try {
        const categoria = await Categoria.create(req.body);
        res.status(201).json(categoria);
    } catch (error) {
        console.error("Erro ao cadastrar categoria:", error);
        res.status(500).json({ error: "Erro ao cadastrar categoria", details: error.message });
    }
};

exports.buscarPorId = async (req, res) => {
    try {
        const categoria = await Categoria.findByPk(req.params.id);
        if (!categoria) return res.status(404).json({ error: "Categoria não encontrada" });
        res.json(categoria);
    } catch (error) {
        console.error("Erro ao buscar categoria:", error);
        res.status(500).json({ error: "Erro ao buscar categoria", details: error.message });
    }
};

exports.atualizar = async (req, res) => {
    try {
        const categoria = await Categoria.findByPk(req.params.id);
        if (!categoria) return res.status(404).json({ error: "Categoria não encontrada" });
        await categoria.update(req.body);
        res.json(categoria);
    } catch (error) {
        console.error("Erro ao atualizar categoria:", error);
        res.status(500).json({ error: "Erro ao atualizar categoria", details: error.message });
    }
};

exports.deletar = async (req, res) => {
    try {
        const categoria = await Categoria.findByPk(req.params.id);
        if (!categoria) return res.status(404).json({ error: "Categoria não encontrada" });
        await categoria.destroy();
        res.status(204).end();
    } catch (error) {
        console.error("Erro ao deletar categoria:", error);
        res.status(500).json({ error: "Erro ao deletar categoria", details: error.message });
    }
};
